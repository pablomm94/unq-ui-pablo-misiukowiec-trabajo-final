export const TURN_DURATION_SECONDS = 15;
 
export const TIMER_WARNING_THRESHOLD_SECONDS = 9;
export const TIMER_DANGER_THRESHOLD_SECONDS = 5;
 
export const MAX_PLAYER_NAME_LENGTH = 15;
 
export const SPANISH_WORD_REGEX = /^[a-záéíóúüñ]+$/i;
 
export const FEEDBACK_MESSAGES = {
  chainRule: "La palabra no respeta la regla de encadenamiento.",
  alreadyUsed: "La palabra ya fue utilizada.",
  notFound: "La palabra no existe.",
  serviceError: "No se pudo validar la palabra. Intentá nuevamente.",
} as const;