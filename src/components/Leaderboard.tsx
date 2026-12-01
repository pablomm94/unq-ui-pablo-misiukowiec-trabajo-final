import type { LeaderboardEntry } from "../types/game";
import "./Leaderboard.css";

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export function Leaderboard({ entries }: LeaderboardProps) {
  return (
    <section className="leaderboard" aria-label="Mejores 10 puntajes">
      <h2 className="leaderboard__title">Mejores 10 puntajes</h2>

      {entries.length === 0 ? (
        <p className="leaderboard__empty">
          Todavía no hay puntajes registrados.
        </p>
      ) : (
        <table className="leaderboard__table">
          <thead>
            <tr>
              <th>#</th>
              <th>Jugador</th>
              <th>Puntaje</th>
              <th>Palabras</th>
              <th className="leaderboard__col-date">Fecha</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={entry.id}>
                <td>{index + 1}</td>
                <td className="leaderboard__name">{entry.playerName}</td>
                <td className="leaderboard__score">{entry.score}</td>
                <td>{entry.wordCount}</td>
                <td className="leaderboard__col-date">{entry.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}