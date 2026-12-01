import { useEffect, useRef, useState } from "react";
import { FeedbackMessage } from "./components/FeedbackMessage";
import { GameOverScreen } from "./components/GameOverScreen";
import { Leaderboard } from "./components/Leaderboard";
import { ScoreBoard } from "./components/ScoreBoard";
import { Timer } from "./components/Timer";
import { WordChain } from "./components/WordChain";
import { WordInput } from "./components/WordInput";
import { leaderboardService } from "./services/leaderboardService";
import { validateWordInDictionary } from "./services/wordApiService";
import type { GameStatus, LeaderboardEntry } from "./types/game";
import {
  calculateTotalScore,
  followsChainRule,
  getRequiredNextLetter,
  isWordAlreadyUsed,
  normalizeWord,
} from "./utils/wordRules";
import "./App.css";

const TURN_DURATION_SECONDS = 15;
const SPANISH_WORD_REGEX = /^[a-záéíóúüñ]+$/i;

function App() {
  const [status, setStatus] = useState<GameStatus>("playing");
  const [words, setWords] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(TURN_DURATION_SECONDS);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [hasChainError, setHasChainError] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    leaderboardService.getTopScores()
  );

  const statusRef = useRef<GameStatus>(status);
  statusRef.current = status;

  useEffect(() => {
    if (status !== "playing" || words.length === 0) {
      return;
    }

    const timerId = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [status, words.length]);

  useEffect(() => {
    if (status === "playing" && words.length > 0 && timeLeft === 0) {
      setStatus("finished");
      setErrorMessage(null);
      setHasChainError(false);
    }
  }, [timeLeft, status, words.length]);

  const totalScore = calculateTotalScore(words);
  const lastWord = words.length > 0 ? words[words.length - 1] : null;
  const requiredLetter = lastWord ? getRequiredNextLetter(lastWord) : null;

  const handleInputChange = (rawValue: string) => {
    if (status !== "playing") {
      return;
    }

    const candidate = normalizeWord(rawValue);
    if (!candidate) {
      setErrorMessage(null);
      setHasChainError(false);
      return;
    }

    if (lastWord && !followsChainRule(lastWord, candidate)) {
      setErrorMessage("La palabra no respeta la regla de encadenamiento.");
      setHasChainError(true);
      return;
    }

    setErrorMessage(null);
    setHasChainError(false);
  };

  const handleWordSubmit = async (rawWord: string): Promise<boolean> => {
    if (status !== "playing" || isValidating || hasChainError) {
      return false;
    }

    const candidate = normalizeWord(rawWord);
    if (!candidate) {
      return false;
    }

    setErrorMessage(null);

    if (lastWord) {
      if (!followsChainRule(lastWord, candidate)) {
        setErrorMessage("La palabra no respeta la regla de encadenamiento.");
        setHasChainError(true);
        return false;
      }

      if (isWordAlreadyUsed(words, candidate)) {
        setErrorMessage("La palabra ya fue utilizada.");
        return false;
      }
    }

    if (!SPANISH_WORD_REGEX.test(candidate)) {
      setErrorMessage("La palabra no existe.");
      return false;
    }

    setIsValidating(true);
    try {
      const exists = await validateWordInDictionary(candidate);

      if (statusRef.current !== "playing") {
        return false;
      }

      if (!exists) {
        setErrorMessage("La palabra no existe.");
        return false;
      }

      setWords((prevWords) => [...prevWords, candidate]);
      setTimeLeft(TURN_DURATION_SECONDS);
      setHasChainError(false);
      return true;
    } catch {
      if (statusRef.current === "playing") {
        setErrorMessage("No se pudo validar la palabra. Intentá nuevamente.");
      }
      return false;
    } finally {
      setIsValidating(false);
    }
  };

  const handleSaveScore = (playerName: string) => {
    const updatedScores = leaderboardService.saveScore(
      playerName,
      totalScore,
      words.length
    );
    setLeaderboard(updatedScores);
  };

  const handlePlayAgain = () => {
    setWords([]);
    setTimeLeft(TURN_DURATION_SECONDS);
    setErrorMessage(null);
    setHasChainError(false);
    setIsValidating(false);
    setStatus("playing");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Palabras Encadenadas</h1>
      </header>

      <main
        className={`app-layout ${
          status === "finished" ? "app-layout--finished" : ""
        }`}
      >
        {status === "playing" && (
          <aside className="app-layout__left">
            <WordChain
              words={words}
              title="Cadena actual"
              emptyMessage="Todavía no ingresaste palabras."
            />
          </aside>
        )}

        <div className="app-layout__center">
          {status === "playing" ? (
            <section className="game-board" aria-label="Tablero de juego">
              <Timer
                secondsLeft={timeLeft}
                maxSeconds={TURN_DURATION_SECONDS}
                hasStarted={words.length > 0}
              />

              <ScoreBoard score={totalScore} wordCount={words.length} />

              <WordInput
                onSubmitWord={handleWordSubmit}
                onValueChange={handleInputChange}
                isValidating={isValidating}
                hasChainError={hasChainError}
                requiredLetter={requiredLetter}
              />

              <FeedbackMessage message={errorMessage} />
            </section>
          ) : (
            <GameOverScreen
              finalScore={totalScore}
              words={words}
              canSaveScore={leaderboardService.qualifiesForTopScores(
                totalScore,
                words.length
              )}
              onSaveScore={handleSaveScore}
              onPlayAgain={handlePlayAgain}
            />
          )}
        </div>

        <aside className="app-layout__right">
          <Leaderboard entries={leaderboard} />
        </aside>
      </main>
    </div>
  );
}

export default App;