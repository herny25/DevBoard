import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuración leída desde variables de entorno (.env.local)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Inicialización segura: evita el error "Firebase App named '[DEFAULT]' already exists"
// si el archivo se importa más de una vez (hot reload, tests, etc.)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Exportamos las instancias listas para usar en toda la app
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
