export type GameStatus = "playing" | "finished";

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  wordCount: number;
  date: string;
}

export interface LeaderboardStorage {
  getTopScores: () => LeaderboardEntry[];
  saveScore: (
    playerName: string,
    score: number,
    wordCount: number
  ) => LeaderboardEntry[];
}