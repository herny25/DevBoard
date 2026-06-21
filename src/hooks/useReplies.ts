import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import type { Reply } from "../types";

export interface ReplyWithId extends Reply {
  id: string;
}

function toReply(docSnap: QueryDocumentSnapshot): ReplyWithId {
  return { id: docSnap.id, ...(docSnap.data() as Reply) };
}

export function useReplies(boardId: string, cardId: string) {
  const [replies, setReplies] = useState<ReplyWithId[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const repliesQuery = query(
      collection(db, "boards", boardId, "cards", cardId, "replies"),
      orderBy("createdAt", "asc"),
    );

    const unsubscribe = onSnapshot(repliesQuery, (snapshot) => {
      setReplies(snapshot.docs.map(toReply));
      setLoading(false);
    });

    return unsubscribe;
  }, [boardId, cardId]);

  return { replies, loading };
}
