import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Navbar } from "../components/layout/Navbar";
import { ReplyList } from "../components/replies/ReplyList";
import { ReplyComposer } from "../components/replies/ReplyComposer";
import { AITutorButton } from "../components/replies/AITutorButton";
import { EditCardModal } from "../components/cards/EditCardModal";
import { ConfirmModal } from "../components/shared/ConfirmModal";
import { useReplies } from "../hooks/useReplies";
import { useAuth } from "../contexts/AuthContext";
import type { Board, Card } from "../types";

export function CardDetailPage() {
  const { boardId, cardId } = useParams<{
    boardId: string;
    cardId: string;
  }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [card, setCard] = useState<Card | null>(null);
  const [board, setBoard] = useState<Board | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const { replies, loading } = useReplies(boardId ?? "", cardId ?? "");

  useEffect(() => {
    if (!boardId || !cardId) return;
    return onSnapshot(
      doc(db, "boards", boardId, "cards", cardId),
      (snapshot) => {
        setCard(snapshot.exists() ? (snapshot.data() as Card) : null);
      },
    );
  }, [boardId, cardId]);

  useEffect(() => {
    if (!boardId) return;
    return onSnapshot(doc(db, "boards", boardId), (snapshot) => {
      setBoard(snapshot.exists() ? (snapshot.data() as Board) : null);
    });
  }, [boardId]);

  if (!boardId || !cardId) return null;

  const canManageCard =
    !!user &&
    !!card &&
    (user.uid === card.authorId ||
      user.uid === board?.ownerId ||
      (board?.moderators ?? []).includes(user.uid));

  const handleDeleteCard = async () => {
    await deleteDoc(doc(db, "boards", boardId, "cards", cardId));
    navigate(`/boards/${boardId}`);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 light:bg-slate-50 light:text-slate-900">
      <Navbar />
      <div className="mx-auto max-w-2xl p-8">
        <Link
          to={`/boards/${boardId}`}
          className="mb-4 inline-block text-sm text-slate-400 hover:text-slate-200 light:text-slate-500 light:hover:text-slate-900"
        >
          ← Volver al board
        </Link>

        {card && (
          <div className="mb-6 rounded-lg border border-slate-700 bg-slate-800 p-4 light:border-slate-200 light:bg-white">
            <div className="mb-2 flex items-start justify-between">
              <h1 className="text-2xl font-bold">{card.title}</h1>
              {canManageCard && (
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(true)}
                    className="rounded-md bg-slate-700 px-3 py-1 text-xs font-medium hover:bg-slate-600 light:bg-slate-200 light:hover:bg-slate-300"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDeleteConfirmOpen(true)}
                    className="rounded-md bg-red-600/20 px-3 py-1 text-xs font-medium text-red-400 hover:bg-red-600/30"
                  >
                    Eliminar
                  </button>
                </div>
              )}
            </div>
            <p className="mb-3 text-slate-300 light:text-slate-700">
              {card.content}
            </p>
            {card.code && (
              <pre className="overflow-x-auto rounded-md bg-slate-900 p-3 text-sm text-slate-200 light:bg-slate-50 light:text-slate-800">
                <code>{card.code}</code>
              </pre>
            )}
            <p className="mb-3 text-xs text-slate-500 light:text-slate-400">
              por {card.authorName}
            </p>
            <AITutorButton
              boardId={boardId}
              cardId={cardId}
              card={card}
              replies={replies}
            />
          </div>
        )}

        <h2 className="mb-3 text-lg font-semibold">Respuestas</h2>
        {loading ? (
          <p className="text-slate-400 light:text-slate-500">
            Cargando respuestas...
          </p>
        ) : (
          <ReplyList replies={replies} />
        )}

        <div className="mt-4">
          <ReplyComposer boardId={boardId} cardId={cardId} />
        </div>
      </div>

      {isEditModalOpen && card && (
        <EditCardModal
          boardId={boardId}
          cardId={cardId}
          card={card}
          onClose={() => setIsEditModalOpen(false)}
        />
      )}

      {isDeleteConfirmOpen && (
        <ConfirmModal
          title="Eliminar card"
          message="Esta acción no se puede deshacer. Las replies de esta card también quedarán huérfanas en Firestore."
          confirmLabel="Eliminar"
          onConfirm={handleDeleteCard}
          onCancel={() => setIsDeleteConfirmOpen(false)}
        />
      )}
    </div>
  );
}
