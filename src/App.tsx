import { useMemo, useState } from "react";
import { FeedbackMessage } from "./components/FeedbackMessage";
import { GameOverScreen } from "./components/GameOverScreen";
import { Leaderboard } from "./components/Leaderboard";
import { ScoreBoard } from "./components/ScoreBoard";
import { Timer } from "./components/Timer";
import { WordChain } from "./components/WordChain";
import { WordInput } from "./components/WordInput";
import { TURN_DURATION_SECONDS } from "./constants/gameConstants";
import { useWordChainGame } from "./hooks/useWordChainGame";
import { leaderboardService } from "./services/leaderboardService";
import type { LeaderboardEntry } from "./types/game";
import "./App.css";
 
function App() {
  const {
    status,
    words,
    timeLeft,
    inputValue,
    isValidating,
    totalScore,
    requiredLetter,
    hasChainError,
    feedbackMessage,
    changeInput,
    submitWord,
    playAgain,
  } = useWordChainGame();
 
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() =>
    leaderboardService.getTopScores()
  );
 
  const canSaveScore = useMemo(
    () =>
      status === "finished" &&
      leaderboardService.qualifiesForTopScores(totalScore, words.length),
    [status, totalScore, words.length]
  );
 
  const handleSaveScore = (playerName: string) => {
    const updatedScores = leaderboardService.saveScore(
      playerName,
      totalScore,
      words.length
    );
    setLeaderboard(updatedScores);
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
                value={inputValue}
                onChange={changeInput}
                onSubmit={submitWord}
                isValidating={isValidating}
                hasChainError={hasChainError}
                requiredLetter={requiredLetter}
              />
 
              <FeedbackMessage message={feedbackMessage} />
            </section>
          ) : (
            <GameOverScreen
              finalScore={totalScore}
              words={words}
              canSaveScore={canSaveScore}
              onSaveScore={handleSaveScore}
              onPlayAgain={playAgain}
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