import type { ReplyWithId } from "../../hooks/useReplies";
import { ReplyItem } from "./ReplyItem";

export function ReplyList({ replies }: { replies: ReplyWithId[] }) {
  if (replies.length === 0) {
    return (
      <p className="text-slate-400 light:text-slate-500">
        Todavía no hay respuestas.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {replies.map((reply) => (
        <ReplyItem key={reply.id} reply={reply} />
      ))}
    </div>
  );
}
