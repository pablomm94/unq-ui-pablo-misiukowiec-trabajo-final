import { TURN_DURATION_SECONDS } from "../constants/gameConstants";
import type { GameStatus } from "../types/game";
 
export interface GameState {
  gameId: number;
  status: GameStatus;
  words: string[];
  timeLeft: number;
  inputValue: string;
  errorMessage: string | null;
  isValidating: boolean;
}
 
export type GameAction =
  | { type: "TICK" }
  | { type: "INPUT_CHANGED"; value: string }
  | { type: "VALIDATION_STARTED" }
  | { type: "WORD_ACCEPTED"; word: string; gameId: number }
  | { type: "WORD_REJECTED"; message: string; gameId: number }
  | { type: "RESET" };
 
export const initialGameState: GameState = {
  gameId: 0,
  status: "playing",
  words: [],
  timeLeft: TURN_DURATION_SECONDS,
  inputValue: "",
  errorMessage: null,
  isValidating: false,
};
 
export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "TICK": {
      if (state.status !== "playing" || state.words.length === 0) {
        return state;
      }
 
      const timeLeft = Math.max(0, state.timeLeft - 1);
      return {
        ...state,
        timeLeft,
        status: timeLeft === 0 ? "finished" : "playing",
      };
    }
 
    case "INPUT_CHANGED":
      return { ...state, inputValue: action.value, errorMessage: null };
 
    case "VALIDATION_STARTED":
      return { ...state, errorMessage: null, isValidating: true };
 
    case "WORD_ACCEPTED":
      if (action.gameId !== state.gameId) {
        return state;
      }
      
      if (state.status !== "playing") {
        return { ...state, isValidating: false };
      }
 
      return {
        ...state,
        words: [...state.words, action.word],
        timeLeft: TURN_DURATION_SECONDS,
        inputValue: "",
        errorMessage: null,
        isValidating: false,
      };
 
    case "WORD_REJECTED":
      if (action.gameId !== state.gameId) {
        return state;
      }
 
      if (state.status !== "playing") {
        return { ...state, isValidating: false };
      }
 
      return { ...state, errorMessage: action.message, isValidating: false };
 
    case "RESET":
      return { ...initialGameState, gameId: state.gameId + 1 };
  }
}