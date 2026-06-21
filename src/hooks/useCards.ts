import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import type { Card } from "../types";

export interface CardWithId extends Card {
  id: string;
}

function toCard(docSnap: QueryDocumentSnapshot): CardWithId {
  return { id: docSnap.id, ...(docSnap.data() as Card) };
}

export function useCards(boardId: string) {
  const [cards, setCards] = useState<CardWithId[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const cardsQuery = query(
      collection(db, "boards", boardId, "cards"),
      orderBy("createdAt", "desc"),
    );

    const unsubscribe = onSnapshot(cardsQuery, (snapshot) => {
      setCards(snapshot.docs.map(toCard));
      setLoading(false);
    });

    return unsubscribe;
  }, [boardId]);

  return { cards, loading };
}
