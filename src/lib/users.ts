import { doc, getDoc, setDoc, serverTimestamp, updateDoc } from "firebase/firestore";
import type { User as FirebaseUser } from "firebase/auth";
import { db } from "./firebase";
import type { AuthProvider } from "../types";

// Crea el documento users/{uid} en el primer login de cada provider, o actualiza lastLoginAt si ya existe
export async function ensureUserDocument(
  user: FirebaseUser,
  authProvider: AuthProvider,
): Promise<void> {
  const userRef = doc(db, "users", user.uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    await setDoc(userRef, {
      displayName: user.displayName ?? "",
      email: user.email,
      photoURL: user.photoURL,
      authProvider,
      createdAt: serverTimestamp(),
    });
    return;
  }

  await updateDoc(userRef, { lastLoginAt: serverTimestamp() });
}
