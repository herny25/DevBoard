import { Link } from "react-router-dom";
import type { CardWithId } from "../../hooks/useCards";

const statusLabels: Record<CardWithId["status"], string> = {
  open: "Abierta",
  answered: "Respondida",
  resolved: "Resuelta",
};

export function CardItem({
  boardId,
  card,
}: {
  boardId: string;
  card: CardWithId;
}) {
  return (
    <Link
      to={`/boards/${boardId}/cards/${card.id}`}
      className="block rounded-lg border border-slate-700 bg-slate-800 p-4 transition hover:border-slate-500 light:border-slate-200 light:bg-white light:hover:border-slate-400"
    >
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-slate-100 light:text-slate-900">
          {card.title}
        </h3>
        <span className="rounded-full bg-slate-700 px-2 py-0.5 text-xs text-slate-300 light:bg-slate-200 light:text-slate-700">
          {statusLabels[card.status]}
        </span>
      </div>
      <p className="mb-2 text-sm text-slate-400 light:text-slate-600">
        {card.content}
      </p>
      {card.code && (
        <pre className="overflow-x-auto rounded-md bg-slate-900 p-3 text-xs text-slate-200 light:bg-slate-50 light:text-slate-800">
          <code>{card.code}</code>
        </pre>
      )}
      {card.tags?.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {card.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-700 px-2 py-0.5 text-xs text-slate-300 light:bg-slate-200 light:text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <p className="mt-2 text-xs text-slate-500 light:text-slate-400">
        por {card.authorName}
      </p>
    </Link>
  );
}
