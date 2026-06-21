import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  arrayUnion,
  collection,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../../contexts/AuthContext";
import type { Board } from "../../types";

export function BoardSearchByCode() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (event: FormEvent) => {
    event.preventDefault();
    if (!user || !code.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const snapshot = await getDocs(
        query(
          collection(db, "boards"),
          where("accessCode", "==", code.trim().toUpperCase()),
        ),
      );

      if (snapshot.empty) {
        setError("No se encontró ningún board con ese código.");
        return;
      }

      const boardDoc = snapshot.docs[0];
      const board = boardDoc.data() as Board;
      const isOwner = board.ownerId === user.uid;
      const isMember = board.members.includes(user.uid);

      if (!isOwner && !isMember) {
        await updateDoc(doc(db, "boards", boardDoc.id), {
          members: arrayUnion(user.uid),
          [`memberNames.${user.uid}`]: user.displayName ?? user.email ?? "Usuario",
          updatedAt: serverTimestamp(),
        });
      }

      navigate(`/boards/${boardDoc.id}`);
    } catch {
      setError("No se pudo buscar el board. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="mb-8 flex flex-wrap items-end gap-3 rounded-lg border border-slate-700 bg-slate-800 p-4 light:border-slate-200 light:bg-white"
    >
      <div className="flex-1">
        <label className="mb-1 block text-sm font-medium text-slate-300 light:text-slate-700">
          ¿Tienes un código de invitación?
        </label>
        <input
          type="text"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Ej: A3F9K2"
          className="w-full rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm uppercase tracking-widest text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
        />
      </div>
      <button
        type="submit"
        disabled={loading || !code.trim()}
        className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 disabled:opacity-50 light:bg-slate-900 light:text-white light:hover:bg-slate-700"
      >
        {loading ? "Buscando..." : "Buscar board"}
      </button>
      {error && <p className="w-full text-sm text-red-400">{error}</p>}
    </form>
  );
}
