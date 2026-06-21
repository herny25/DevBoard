import type { CardWithId } from "../../hooks/useCards";

type StatusFilter = CardWithId["status"] | "all";

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "Todos los estados" },
  { value: "open", label: "Abierta" },
  { value: "answered", label: "Respondida" },
  { value: "resolved", label: "Resuelta" },
];

export function CardFilters({
  search,
  onSearchChange,
  tag,
  onTagChange,
  status,
  onStatusChange,
  availableTags,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  tag: string;
  onTagChange: (value: string) => void;
  status: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  availableTags: string[];
}) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <input
        type="text"
        placeholder="Buscar por título o contenido..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        className="min-w-[200px] flex-1 rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
      />
      <select
        value={tag}
        onChange={(event) => onTagChange(event.target.value)}
        className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:focus:border-slate-500"
      >
        <option value="all">Todas las tags</option>
        {availableTags.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <select
        value={status}
        onChange={(event) => onStatusChange(event.target.value as StatusFilter)}
        className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:focus:border-slate-500"
      >
        {statusOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
