export type GameStatus = "playing" | "finished";

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  wordCount: number;
}

export interface LeaderboardStorage {
  getTopScores: () => LeaderboardEntry[];
  qualifiesForTopScores: (score: number, wordCount: number) => boolean;
  saveScore: (
    playerName: string,
    score: number,
    wordCount: number
  ) => LeaderboardEntry[];
}