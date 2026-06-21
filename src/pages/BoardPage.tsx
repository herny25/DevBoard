import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { arrayRemove, deleteDoc, deleteField, doc, onSnapshot, updateDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Navbar } from "../components/layout/Navbar";
import { CardList } from "../components/cards/CardList";
import { CreateCardModal } from "../components/cards/CreateCardModal";
import { CardFilters } from "../components/cards/CardFilters";
import { JoinBoardButton } from "../components/boards/JoinBoardButton";
import { MembersPanel } from "../components/boards/MembersPanel";
import { EditBoardModal } from "../components/boards/EditBoardModal";
import { ConfirmModal } from "../components/shared/ConfirmModal";
import { useCards, type CardWithId } from "../hooks/useCards";
import { useAuth } from "../contexts/AuthContext";
import type { Board } from "../types";

export function BoardPage() {
  const { boardId } = useParams<{ boardId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [board, setBoard] = useState<Board | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isLeaveConfirmOpen, setIsLeaveConfirmOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [tagFilter, setTagFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<
    CardWithId["status"] | "all"
  >("all");
  const { cards, loading } = useCards(boardId ?? "");

  useEffect(() => {
    if (!boardId) return;
    return onSnapshot(doc(db, "boards", boardId), (snapshot) => {
      setBoard(snapshot.exists() ? (snapshot.data() as Board) : null);
    });
  }, [boardId]);

  if (!boardId) return null;

  const isOwner = !!user && board?.ownerId === user.uid;
  const isMember = !!user && (board?.members ?? []).includes(user.uid);
  const isModerator = !!user && (board?.moderators ?? []).includes(user.uid);
  const canJoin = !!user && !!board?.isPublic && !isOwner && !isMember;

  const roleLabel = isOwner ? "👑 Owner" : isModerator ? "🛠️ Moderador" : null;

  const availableTags = Array.from(
    new Set(cards.flatMap((card) => card.tags ?? [])),
  ).sort();

  const filteredCards = cards.filter((card) => {
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      card.title.toLowerCase().includes(query) ||
      card.content.toLowerCase().includes(query);
    const matchesTag = tagFilter === "all" || (card.tags ?? []).includes(tagFilter);
    const matchesStatus = statusFilter === "all" || card.status === statusFilter;
    return matchesSearch && matchesTag && matchesStatus;
  });

  const handleDeleteBoard = async () => {
    await deleteDoc(doc(db, "boards", boardId));
    navigate("/dashboard");
  };

  const handleLeaveBoard = async () => {
    if (!user) return;
    await updateDoc(doc(db, "boards", boardId), {
      members: arrayRemove(user.uid),
      moderators: arrayRemove(user.uid),
      [`memberNames.${user.uid}`]: deleteField(),
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 light:bg-slate-50 light:text-slate-900">
      <Navbar />
      <div className="p-8">
        <Link
          to="/dashboard"
          className="mb-4 inline-block text-sm text-slate-400 hover:text-slate-200 light:text-slate-500 light:hover:text-slate-900"
        >
          ← Volver al dashboard
        </Link>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold">{board?.title ?? "Board"}</h1>
              {roleLabel && (
                <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-xs font-medium text-purple-300">
                  {roleLabel}
                </span>
              )}
            </div>
            {board?.description && (
              <p className="text-slate-400 light:text-slate-500">
                {board.description}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {canJoin && <JoinBoardButton boardId={boardId} />}
            {isMember && !isOwner && (
              <button
                type="button"
                onClick={() => setIsLeaveConfirmOpen(true)}
                className="rounded-md bg-red-600/20 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-600/30"
              >
                Salir del board
              </button>
            )}
            {isOwner && (
              <>
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(true)}
                  className="rounded-md bg-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-600 light:bg-slate-200 light:hover:bg-slate-300"
                >
                  Editar board
                </button>
                <button
                  type="button"
                  onClick={() => setIsDeleteConfirmOpen(true)}
                  className="rounded-md bg-red-600/20 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-600/30"
                >
                  Eliminar board
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 light:bg-slate-900 light:text-white light:hover:bg-slate-700"
            >
              Nueva card
            </button>
          </div>
        </div>

        {isOwner && board && (
          <div className="mb-6">
            <h2 className="mb-2 text-lg font-semibold">Miembros</h2>
            <MembersPanel boardId={boardId} board={board} />
          </div>
        )}

        {loading ? (
          <p className="text-slate-400 light:text-slate-500">Cargando cards...</p>
        ) : (
          <>
            <CardFilters
              search={search}
              onSearchChange={setSearch}
              tag={tagFilter}
              onTagChange={setTagFilter}
              status={statusFilter}
              onStatusChange={setStatusFilter}
              availableTags={availableTags}
            />
            <CardList boardId={boardId} cards={filteredCards} />
          </>
        )}
      </div>

      {isCreateModalOpen && (
        <CreateCardModal
          boardId={boardId}
          onClose={() => setIsCreateModalOpen(false)}
        />
      )}

      {isEditModalOpen && board && (
        <EditBoardModal
          boardId={boardId}
          board={board}
          onClose={() => setIsEditModalOpen(false)}
        />
      )}

      {isDeleteConfirmOpen && (
        <ConfirmModal
          title="Eliminar board"
          message="Esta acción no se puede deshacer. Se eliminará el board, pero las cards y replies existentes quedarán huérfanas en Firestore (no se borran en cascada)."
          confirmLabel="Eliminar"
          onConfirm={handleDeleteBoard}
          onCancel={() => setIsDeleteConfirmOpen(false)}
        />
      )}

      {isLeaveConfirmOpen && (
        <ConfirmModal
          title="Salir del board"
          message="Perderás acceso a este board y a sus cards. Podrás volver a unirte después si sigue siendo público."
          confirmLabel="Salir"
          onConfirm={handleLeaveBoard}
          onCancel={() => setIsLeaveConfirmOpen(false)}
        />
      )}
    </div>
  );
}
