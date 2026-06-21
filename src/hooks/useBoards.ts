import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  query,
  where,
  type QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../contexts/AuthContext";
import type { Board } from "../types";

export interface BoardWithId extends Board {
  id: string;
}

function toBoard(docSnap: QueryDocumentSnapshot): BoardWithId {
  return { id: docSnap.id, ...(docSnap.data() as Board) };
}

export function useBoards() {
  const { user } = useAuth();
  const [ownedBoards, setOwnedBoards] = useState<BoardWithId[]>([]);
  const [memberBoards, setMemberBoards] = useState<BoardWithId[]>([]);
  const [publicBoards, setPublicBoards] = useState<BoardWithId[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setOwnedBoards([]);
      setMemberBoards([]);
      setPublicBoards([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    // Tres queries separadas: Firestore no permite combinar igualdad y
    // array-contains en una sola query OR para este modelo. Además, "boards
    // públicos" es una consulta independiente de "boards donde participo",
    // necesaria para poder descubrir boards públicos ajenos.
    let ownedLoaded = false;
    let memberLoaded = false;
    let publicLoaded = false;
    const maybeFinishLoading = () => {
      if (ownedLoaded && memberLoaded && publicLoaded) setLoading(false);
    };

    const unsubOwned = onSnapshot(
      query(collection(db, "boards"), where("ownerId", "==", user.uid)),
      (snapshot) => {
        setOwnedBoards(snapshot.docs.map(toBoard));
        ownedLoaded = true;
        maybeFinishLoading();
      },
    );

    const unsubMember = onSnapshot(
      query(collection(db, "boards"), where("members", "array-contains", user.uid)),
      (snapshot) => {
        setMemberBoards(snapshot.docs.map(toBoard));
        memberLoaded = true;
        maybeFinishLoading();
      },
    );

    const unsubPublic = onSnapshot(
      query(collection(db, "boards"), where("isPublic", "==", true)),
      (snapshot) => {
        setPublicBoards(snapshot.docs.map(toBoard));
        publicLoaded = true;
        maybeFinishLoading();
      },
    );

    return () => {
      unsubOwned();
      unsubMember();
      unsubPublic();
    };
  }, [user]);

  const discoverableBoards = publicBoards.filter(
    (board) =>
      board.ownerId !== user?.uid &&
      !(board.members ?? []).includes(user?.uid ?? ""),
  );

  return { ownedBoards, memberBoards, discoverableBoards, loading };
}
