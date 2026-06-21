import { Link } from "react-router-dom";
import type { BoardWithId } from "../../hooks/useBoards";
import { useAuth } from "../../contexts/AuthContext";

export function BoardCard({ board }: { board: BoardWithId }) {
  const { user } = useAuth();
  const isModerator = !!user && (board.moderators ?? []).includes(user.uid);

  return (
    <Link
      to={`/boards/${board.id}`}
      className="block rounded-lg border border-slate-700 bg-slate-800 p-4 transition hover:border-slate-500 light:border-slate-200 light:bg-white light:hover:border-slate-400"
    >
      <h3 className="mb-1 font-semibold text-slate-100 light:text-slate-900">
        {board.title}
      </h3>
      <p className="text-sm text-slate-400 light:text-slate-500">
        {board.description}
      </p>
      <div className="mt-2 flex gap-1.5">
        {board.isPublic && (
          <span className="inline-block rounded-full bg-slate-700 px-2 py-0.5 text-xs text-slate-300 light:bg-slate-200 light:text-slate-700">
            Público
          </span>
        )}
        {isModerator && (
          <span className="inline-block rounded-full bg-purple-500/20 px-2 py-0.5 text-xs text-purple-300">
            Moderador
          </span>
        )}
      </div>
    </Link>
  );
}
