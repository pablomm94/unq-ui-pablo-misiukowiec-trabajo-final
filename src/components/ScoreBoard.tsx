import "./ScoreBoard.css";

interface ScoreBoardProps {
  score: number;
  wordCount: number;
}

export function ScoreBoard({ score, wordCount }: ScoreBoardProps) {
  return (
    <section className="scoreboard" aria-label="Marcador de partida">
      <div className="scoreboard__item">
        <span className="scoreboard__label">Puntaje</span>
        <strong className="scoreboard__value" aria-live="polite">
          {score}
        </strong>
      </div>
      <div className="scoreboard__item">
        <span className="scoreboard__label">Palabras</span>
        <strong className="scoreboard__value">{wordCount}</strong>
      </div>
    </section>
  );
}