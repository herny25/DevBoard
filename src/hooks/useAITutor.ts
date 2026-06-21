import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../lib/firebase";
import { tutorModel } from "../lib/ai";
import type { Card } from "../types";
import type { ReplyWithId } from "./useReplies";

function buildPrompt(card: Card, replies: ReplyWithId[]): string {
  const codeBlock = card.code
    ? `\n\nCódigo (${card.language ?? "sin especificar"}):\n\`\`\`${card.language ?? ""}\n${card.code}\n\`\`\``
    : "";

  const repliesContext = replies.length
    ? `\n\nRespuestas previas:\n${replies
        .map((reply) => `- ${reply.authorName}: ${reply.content}`)
        .join("\n")}`
    : "";

  return `Título: ${card.title}\n\nDuda: ${card.content}${codeBlock}${repliesContext}`;
}

export function useAITutor(boardId: string, cardId: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const askTutor = async (card: Card, replies: ReplyWithId[]) => {
    setLoading(true);
    setError(null);
    try {
      const result = await tutorModel.generateContent(
        buildPrompt(card, replies),
      );

      await addDoc(
        collection(db, "boards", boardId, "cards", cardId, "replies"),
        {
          content: result.response.text(),
          authorId: "ai-tutor",
          authorName: "Tutor IA",
          isAI: true,
          createdAt: serverTimestamp(),
        },
      );
    } catch {
      setError("El tutor IA no pudo responder. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return { askTutor, loading, error };
}
