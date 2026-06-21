import type { Timestamp } from "firebase/firestore";

export type AuthProvider = "google" | "password";

export interface User {
  displayName: string;
  email: string | null;
  photoURL: string | null;
  authProvider: AuthProvider;
  createdAt: Timestamp;
}

export interface Board {
  title: string;
  description: string;
  ownerId: string;
  members: string[];
  moderators: string[];
  memberNames: Record<string, string>;
  isPublic: boolean;
  accessCode: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Card {
  title: string;
  content: string;
  code: string | null;
  language: string | null;
  tags: string[];
  authorId: string;
  authorName: string;
  status: "open" | "answered" | "resolved";
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Reply {
  content: string;
  authorId: string;
  authorName: string;
  isAI: boolean;
  createdAt: Timestamp;
}
