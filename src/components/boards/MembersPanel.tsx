import { useState } from "react";
import {
  arrayRemove,
  arrayUnion,
  deleteField,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../lib/firebase";
import { ConfirmModal } from "../shared/ConfirmModal";
import type { Board } from "../../types";

export function MembersPanel({
  boardId,
  board,
}: {
  boardId: string;
  board: Board;
}) {
  const members = board.members ?? [];
  const moderators = board.moderators ?? [];
  const memberNames = board.memberNames ?? {};
  const [removeTarget, setRemoveTarget] = useState<string | null>(null);

  const toggleModerator = async (uid: string, isModerator: boolean) => {
    await updateDoc(doc(db, "boards", boardId), {
      moderators: isModerator ? arrayRemove(uid) : arrayUnion(uid),
    });
  };

  const handleRemoveMember = async (uid: string) => {
    await updateDoc(doc(db, "boards", boardId), {
      members: arrayRemove(uid),
      moderators: arrayRemove(uid),
      [`memberNames.${uid}`]: deleteField(),
    });
  };

  if (members.length === 0) {
    return (
      <p className="text-sm text-slate-400 light:text-slate-500">
        Todavía no hay miembros.
      </p>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        {members.map((uid) => {
          const isModerator = moderators.includes(uid);
          return (
            <div
              key={uid}
              className="flex items-center justify-between rounded-md border border-slate-700 bg-slate-800 px-3 py-2 light:border-slate-200 light:bg-white"
            >
              <span className="text-sm text-slate-200 light:text-slate-800">
                {memberNames[uid] ?? uid}
                {isModerator && (
                  <span className="ml-2 rounded-full bg-purple-500/20 px-2 py-0.5 text-xs text-purple-300">
                    Moderador
                  </span>
                )}
              </span>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => toggleModerator(uid, isModerator)}
                  className="text-xs text-slate-400 hover:text-slate-200 light:text-slate-500 light:hover:text-slate-900"
                >
                  {isModerator ? "Quitar moderador" : "Hacer moderador"}
                </button>
                <button
                  type="button"
                  onClick={() => setRemoveTarget(uid)}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  Quitar del board
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {removeTarget && (
        <ConfirmModal
          title="Quitar miembro"
          message={`${memberNames[removeTarget] ?? removeTarget} perderá acceso a este board.`}
          confirmLabel="Quitar"
          onConfirm={() => handleRemoveMember(removeTarget)}
          onCancel={() => setRemoveTarget(null)}
        />
      )}
    </>
  );
}
