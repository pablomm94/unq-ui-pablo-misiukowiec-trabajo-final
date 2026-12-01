export type GameStatus = "playing" | "finished";

export interface LeaderboardEntry {
  id: string;
  score: number;
  wordCount: number;
  date: string;
}

export interface LeaderboardStorage {
  getTopScores: () => LeaderboardEntry[];
  saveScore: (score: number, wordCount: number) => LeaderboardEntry[];
}