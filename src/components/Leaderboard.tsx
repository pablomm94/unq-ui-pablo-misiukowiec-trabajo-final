import type { LeaderboardEntry } from "../types/game";
import "./Leaderboard.css";

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export function Leaderboard({ entries }: LeaderboardProps) {
  return (
    <section className="leaderboard" aria-label="Top 10">
      <h2 className="leaderboard__title">Top diez jugadores</h2>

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
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr key={entry.id}>
                <td>{index + 1}</td>
                <td className="leaderboard__name">{entry.playerName}</td>
                <td className="leaderboard__score">{entry.score}</td>
                <td>{entry.wordCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}