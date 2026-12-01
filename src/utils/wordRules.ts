const ACCENT_MAP: Record<string, string> = {
    á: "a",
    é: "e",
    í: "i",
    ó: "o",
    ú: "u",
    ü: "u",
  };
  
  function normalizeLetter(char: string): string {
    const lower = char.toLowerCase();
    return ACCENT_MAP[lower] ?? lower;
  }
  
  export function normalizeWord(rawWord: string): string {
    return rawWord.trim().toLowerCase();
  }
  
  export function getRequiredNextLetter(word: string): string {
    const clean = normalizeWord(word);
    if (!clean) return "";
    return normalizeLetter(clean.charAt(clean.length - 1));
  }
  
  export function followsChainRule(previousWord: string, nextWord: string): boolean {
    const lastLetter = getRequiredNextLetter(previousWord);
    const cleanNext = normalizeWord(nextWord);
    if (!lastLetter || !cleanNext) return false;
  
    const firstLetter = normalizeLetter(cleanNext.charAt(0));
    return lastLetter === firstLetter;
  }
  
  export function isWordAlreadyUsed(usedWords: string[], candidate: string): boolean {
    const cleanCandidate = normalizeWord(candidate);
    return usedWords.some((word) => normalizeWord(word) === cleanCandidate);
  }
  
  export function calculateWordScore(word: string): number {
    return normalizeWord(word).length;
  }
  
  export function calculateTotalScore(words: string[]): number {
    return words.reduce((total, word) => total + calculateWordScore(word), 0);
  }