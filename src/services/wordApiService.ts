const API_BASE_URL = "https://word-api-hmlg.vercel.app/api/validate";

interface ValidateResponse {
  exists: boolean;
}

export async function validateWordInDictionary(word: string): Promise<boolean> {
  const cleanWord = word.trim();
  if (!cleanWord) return false;

  const response = await fetch(
    `${API_BASE_URL}?word=${encodeURIComponent(cleanWord)}`
  );

  if (!response.ok) {
    throw new Error("No se pudo conectar con el servicio de validación.");
  }

  const data: ValidateResponse = await response.json();
  return Boolean(data.exists);
}