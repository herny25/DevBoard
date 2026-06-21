import { useState, type FormEvent } from "react";
import { doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { TagInput } from "./TagInput";
import { languageOptions } from "./languageOptions";
import type { Card } from "../../types";

const statusOptions: { value: Card["status"]; label: string }[] = [
  { value: "open", label: "Abierta" },
  { value: "answered", label: "Respondida" },
  { value: "resolved", label: "Resuelta" },
];

export function EditCardModal({
  boardId,
  cardId,
  card,
  onClose,
}: {
  boardId: string;
  cardId: string;
  card: Card;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(card.title);
  const [content, setContent] = useState(card.content);
  const [code, setCode] = useState(card.code ?? "");
  const [language, setLanguage] = useState(card.language ?? languageOptions[0].value);
  const [tags, setTags] = useState<string[]>(card.tags ?? []);
  const [status, setStatus] = useState<Card["status"]>(card.status);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    setLoading(true);
    setError(null);
    try {
      const trimmedCode = code.trim();
      await updateDoc(doc(db, "boards", boardId, "cards", cardId), {
        title,
        content,
        code: trimmedCode || null,
        language: trimmedCode ? language : null,
        tags,
        status,
        updatedAt: serverTimestamp(),
      });
      onClose();
    } catch {
      setError("No se pudo guardar la card. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-lg border border-slate-700 bg-slate-800 p-6 light:border-slate-200 light:bg-white">
        <h2 className="mb-4 text-xl font-bold text-slate-100 light:text-slate-900">
          Editar card
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            required
            placeholder="Título"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
          />
          <textarea
            required
            placeholder="¿Cuál es tu duda?"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={3}
            className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
          />
          <textarea
            placeholder="Snippet de código (opcional)"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            rows={4}
            className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
          />
          {code.trim() && (
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:focus:border-slate-500"
            >
              {languageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}

          <TagInput tags={tags} onChange={setTags} />

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as Card["status"])}
            className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:focus:border-slate-500"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2 text-sm font-medium text-slate-300 hover:text-slate-100 light:text-slate-500 light:hover:text-slate-900"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 disabled:opacity-50 light:bg-slate-900 light:text-white light:hover:bg-slate-700"
            >
              {loading ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
