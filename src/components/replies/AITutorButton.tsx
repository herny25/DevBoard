import { useAITutor } from "../../hooks/useAITutor";
import type { Card } from "../../types";
import type { ReplyWithId } from "../../hooks/useReplies";

export function AITutorButton({
  boardId,
  cardId,
  card,
  replies,
}: {
  boardId: string;
  cardId: string;
  card: Card;
  replies: ReplyWithId[];
}) {
  const { askTutor, loading, error } = useAITutor(boardId, cardId);

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={() => askTutor(card, replies)}
        disabled={loading}
        className="self-start rounded-md bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-500 disabled:opacity-50"
      >
        {loading ? "Pensando..." : "Pedir ayuda al tutor IA"}
      </button>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
