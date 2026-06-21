import { arrayUnion, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useAuth } from "../../contexts/AuthContext";

export function JoinBoardButton({ boardId }: { boardId: string }) {
  const { user } = useAuth();

  const handleJoin = async () => {
    if (!user) return;
    await updateDoc(doc(db, "boards", boardId), {
      members: arrayUnion(user.uid),
      [`memberNames.${user.uid}`]: user.displayName ?? user.email ?? "Usuario",
      updatedAt: serverTimestamp(),
    });
  };

  return (
    <button
      type="button"
      onClick={handleJoin}
      className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 light:bg-slate-900 light:text-white light:hover:bg-slate-700"
    >
      Unirme a este board
    </button>
  );
}
