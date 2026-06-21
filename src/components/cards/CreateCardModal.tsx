import { useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../../contexts/AuthContext";
import { TagInput } from "./TagInput";
import { languageOptions } from "./languageOptions";

export function CreateCardModal({
  boardId,
  onClose,
}: {
  boardId: string;
  onClose: () => void;
}) {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState(languageOptions[0].value);
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user) return;

    setLoading(true);
    setError(null);
    try {
      const trimmedCode = code.trim();
      await addDoc(collection(db, "boards", boardId, "cards"), {
        title,
        content,
        code: trimmedCode || null,
        language: trimmedCode ? language : null,
        tags,
        authorId: user.uid,
        authorName: user.displayName ?? user.email ?? "Usuario",
        status: "open",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      onClose();
    } catch {
      setError("No se pudo crear la card. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-lg border border-slate-700 bg-slate-800 p-6 light:border-slate-200 light:bg-white">
        <h2 className="mb-4 text-xl font-bold text-slate-100 light:text-slate-900">
          Nueva card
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
              {loading ? "Creando..." : "Crear card"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
