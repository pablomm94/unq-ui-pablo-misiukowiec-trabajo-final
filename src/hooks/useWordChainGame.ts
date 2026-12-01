import { useEffect, useReducer } from "react";
import {
  FEEDBACK_MESSAGES,
  SPANISH_WORD_REGEX,
} from "../constants/gameConstants";
import { validateWordInDictionary } from "../services/wordApiService";
import {
  calculateTotalScore,
  followsChainRule,
  getRequiredNextLetter,
  isWordAlreadyUsed,
  normalizeWord,
} from "../utils/wordRules";
import { gameReducer, initialGameState } from "./gameReducer";
 
export function useWordChainGame() {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  const {
    gameId,
    status,
    words,
    timeLeft,
    inputValue,
    errorMessage,
    isValidating,
  } = state;
 
  useEffect(() => {
    if (status !== "playing" || words.length === 0) {
      return;
    }
 
    const timerId = window.setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);
 
    return () => window.clearInterval(timerId);
  }, [status, words.length]);
 
  const totalScore = calculateTotalScore(words);
  const lastWord = words.length > 0 ? words[words.length - 1] : null;
  const requiredLetter = lastWord ? getRequiredNextLetter(lastWord) : null;
  const candidate = normalizeWord(inputValue);
  const hasChainError = Boolean(
    lastWord && candidate && !followsChainRule(lastWord, candidate)
  );
  const feedbackMessage = hasChainError
    ? FEEDBACK_MESSAGES.chainRule
    : errorMessage;
 
  const changeInput = (value: string) => {
    dispatch({ type: "INPUT_CHANGED", value });
  };
 
  const submitWord = async () => {
    if (status !== "playing" || isValidating || hasChainError || !candidate) {
      return;
    }
 
    const reject = (message: string) => {
      dispatch({ type: "WORD_REJECTED", message, gameId });
    };
 
    if (isWordAlreadyUsed(words, candidate)) {
      reject(FEEDBACK_MESSAGES.alreadyUsed);
      return;
    }
 
    if (!SPANISH_WORD_REGEX.test(candidate)) {
      reject(FEEDBACK_MESSAGES.notFound);
      return;
    }
 
    dispatch({ type: "VALIDATION_STARTED" });
    try {
      const exists = await validateWordInDictionary(candidate);
 
      if (exists) {
        dispatch({ type: "WORD_ACCEPTED", word: candidate, gameId });
      } else {
        reject(FEEDBACK_MESSAGES.notFound);
      }
    } catch {
      reject(FEEDBACK_MESSAGES.serviceError);
    }
  };
 
  const playAgain = () => {
    dispatch({ type: "RESET" });
  };
 
  return {
    status,
    words,
    timeLeft,
    inputValue,
    isValidating,
    totalScore,
    requiredLetter,
    hasChainError,
    feedbackMessage,
    changeInput,
    submitWord,
    playAgain,
  };
}