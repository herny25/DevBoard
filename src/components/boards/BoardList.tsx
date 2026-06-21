import type { BoardWithId } from "../../hooks/useBoards";
import { BoardCard } from "./BoardCard";

export function BoardList({
  boards,
  emptyMessage = "Todavía no tienes boards. Crea el primero.",
}: {
  boards: BoardWithId[];
  emptyMessage?: string;
}) {
  if (boards.length === 0) {
    return (
      <p className="text-slate-400 light:text-slate-500">{emptyMessage}</p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {boards.map((board) => (
        <BoardCard key={board.id} board={board} />
      ))}
    </div>
  );
}
