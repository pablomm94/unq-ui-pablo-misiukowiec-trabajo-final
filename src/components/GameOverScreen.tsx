import { WordChain } from "./WordChain";
import "./GameOverScreen.css";

interface GameOverScreenProps {
  finalScore: number;
  words: string[];
  onPlayAgain: () => void;
}

export function GameOverScreen({
  finalScore,
  words,
  onPlayAgain,
}: GameOverScreenProps) {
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