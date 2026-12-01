import type { LeaderboardEntry, LeaderboardStorage } from "../types/game";

const STORAGE_KEY = "palabras_encadenadas_top10";
const MAX_ENTRIES = 10;

class LocalStorageLeaderboardService implements LeaderboardStorage {
  getTopScores(): LeaderboardEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  qualifiesForTopScores(score: number, wordCount: number): boolean {
    if (score <= 0 || wordCount <= 0) {
      return false;
    }

    const currentScores = this.getTopScores();
    if (currentScores.length < MAX_ENTRIES) {
      return true;
    }

    const tenthEntry = currentScores[MAX_ENTRIES - 1];
    return (
      score > tenthEntry.score ||
      (score === tenthEntry.score && wordCount > tenthEntry.wordCount)
    );
  }

  saveScore(
    playerName: string,
    score: number,
    wordCount: number
  ): LeaderboardEntry[] {
    if (!this.qualifiesForTopScores(score, wordCount)) {
      return this.getTopScores();
    }

    const cleanName = playerName.trim() || "Anónimo";
    const currentScores = this.getTopScores();

    const newEntry: LeaderboardEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      playerName: cleanName,
      score,
      wordCount,
    };

    const updatedScores = [...currentScores, newEntry]
      .sort((a, b) => b.score - a.score || b.wordCount - a.wordCount)
      .slice(0, MAX_ENTRIES);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedScores));
    } catch {
      // Si el almacenamiento está bloqueado o lleno, devolvemos el listado en memoria
    }

    return updatedScores;
  }
}

export const leaderboardService: LeaderboardStorage =
  new LocalStorageLeaderboardService();