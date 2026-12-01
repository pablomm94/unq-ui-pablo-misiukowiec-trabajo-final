import { useState, type FormEvent } from "react";
import { MAX_PLAYER_NAME_LENGTH } from "../constants/gameConstants";
import { WordChain } from "./WordChain";
import "./GameOverScreen.css";

interface GameOverScreenProps {
  finalScore: number;
  words: string[];
  canSaveScore: boolean;
  onSaveScore: (playerName: string) => void;
  onPlayAgain: () => void;
}

export function GameOverScreen({
  finalScore,
  words,
  canSaveScore,
  onSaveScore,
  onPlayAgain,
}: GameOverScreenProps) {
  const [playerName, setPlayerName] = useState("");
  const [hasSaved, setHasSaved] = useState(false);

  const handleSaveSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (hasSaved || !canSaveScore) return;

    onSaveScore(playerName);
    setHasSaved(true);
  };

  return (
    <section className="game-over" aria-label="Fin de partida">
      <h2 className="game-over__title">¡Partida finalizada!</h2>
      <p className="game-over__subtitle">Se agotó el tiempo del turno.</p>

      <div className="game-over__summary">
        <div className="game-over__stat">
          <span className="game-over__stat-label">Puntaje final</span>
          <strong className="game-over__stat-value">{finalScore}</strong>
        </div>
        <div className="game-over__stat">
          <span className="game-over__stat-label">Palabras encadenadas</span>
          <strong className="game-over__stat-value">{words.length}</strong>
        </div>
      </div>

      <WordChain
        words={words}
        title="Cadena formada"
        emptyMessage="No se encadenaron palabras."
      />

      {(canSaveScore || hasSaved) && (
        <div className="game-over__save-box">
          {hasSaved ? (
            <p className="game-over__saved">Puntaje guardado en el Top 10.</p>
          ) : (
            <form className="game-over__form" onSubmit={handleSaveSubmit}>
              <input
                type="text"
                className="game-over__input"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Tu nombre (opcional)"
                maxLength={MAX_PLAYER_NAME_LENGTH}
                autoComplete="off"
              />
              <button type="submit" className="game-over__save-button">
                Guardar puntaje
              </button>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        className="game-over__button"
        onClick={onPlayAgain}
      >
        Jugar otra partida
      </button>
    </section>
  );
}