import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import app from "./firebase";

const ai = getAI(app, { backend: new GoogleAIBackend() });

const SYSTEM_PROMPT =
  "Eres un tutor de programación que responde dudas técnicas de forma clara, concisa y didáctica. " +
  "Tu audiencia son desarrolladores aprendiendo. Si hay código, explícalo línea por línea cuando sea útil. " +
  "Si detectas un error o mala práctica, menciónalo con tacto. Responde siempre en español, en máximo 4 párrafos. " +
  "Usa formato Markdown.";

// gemini-2.0-flash fue dado de baja el 1 de junio de 2026; gemini-3.5-flash es el
// Flash estable más reciente disponible al momento de escribir este código.
export const tutorModel = getGenerativeModel(ai, {
  model: "gemini-3.5-flash",
  systemInstruction: SYSTEM_PROMPT,
});
