import { useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../../contexts/AuthContext";

export function ReplyComposer({
  boardId,
  cardId,
}: {
  boardId: string;
  cardId: string;
}) {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!user || !content.trim()) return;

    setLoading(true);
    setError(null);
    try {
      await addDoc(
        collection(db, "boards", boardId, "cards", cardId, "replies"),
        {
          content: content.trim(),
          authorId: user.uid,
          authorName: user.displayName ?? user.email ?? "Usuario",
          isAI: false,
          createdAt: serverTimestamp(),
        },
      );
      setContent("");
    } catch {
      setError("No se pudo enviar la respuesta. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <textarea
        required
        placeholder="Escribe una respuesta..."
        value={content}
        onChange={(event) => setContent(event.target.value)}
        rows={3}
        className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="self-end rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 disabled:opacity-50 light:bg-slate-900 light:text-white light:hover:bg-slate-700"
      >
        {loading ? "Enviando..." : "Responder"}
      </button>
    </form>
  );
}
