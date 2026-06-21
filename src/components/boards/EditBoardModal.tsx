import { useState, type FormEvent } from "react";
import { doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { generateAccessCode } from "../../lib/accessCode";
import type { Board } from "../../types";

export function EditBoardModal({
  boardId,
  board,
  onClose,
}: {
  boardId: string;
  board: Board;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(board.title);
  const [description, setDescription] = useState(board.description);
  const [isPublic, setIsPublic] = useState(board.isPublic);
  const [accessCode, setAccessCode] = useState(board.accessCode ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegenerateCode = async () => {
    const newCode = generateAccessCode();
    try {
      await updateDoc(doc(db, "boards", boardId), {
        accessCode: newCode,
        updatedAt: serverTimestamp(),
      });
      setAccessCode(newCode);
    } catch {
      setError("No se pudo generar el código. Intenta de nuevo.");
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    setLoading(true);
    setError(null);
    try {
      await updateDoc(doc(db, "boards", boardId), {
        title,
        description,
        isPublic,
        updatedAt: serverTimestamp(),
      });
      onClose();
    } catch {
      setError("No se pudo guardar el board. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-lg border border-slate-700 bg-slate-800 p-6 light:border-slate-200 light:bg-white">
        <h2 className="mb-4 text-xl font-bold text-slate-100 light:text-slate-900">
          Editar board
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
            placeholder="Descripción"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
            className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
          />
          <label className="flex items-center gap-2 text-sm text-slate-300 light:text-slate-700">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(event) => setIsPublic(event.target.checked)}
            />
            Board público
          </label>

          <div className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 light:border-slate-300 light:bg-slate-50">
            <p className="text-xs text-slate-400 light:text-slate-500">
              Código de invitación
            </p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <span className="font-mono text-lg tracking-widest text-slate-100 light:text-slate-900">
                {accessCode ?? "—"}
              </span>
              <button
                type="button"
                onClick={handleRegenerateCode}
                className="text-xs text-slate-400 hover:text-slate-200 light:text-slate-500 light:hover:text-slate-900"
              >
                {accessCode ? "Regenerar" : "Generar"}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500 light:text-slate-400">
              Compártelo para que alguien encuentre y se una a este board por
              código, sobre todo si es privado.
            </p>
          </div>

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
