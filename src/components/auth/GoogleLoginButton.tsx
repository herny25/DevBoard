import { useState } from "react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../lib/firebase";
import { ensureUserDocument } from "../../lib/users";

const googleProvider = new GoogleAuthProvider();

export function GoogleLoginButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await ensureUserDocument(result.user, "google");
    } catch {
      setError("No se pudo iniciar sesión con Google. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="w-full rounded-md bg-white px-4 py-2 font-medium text-slate-900 transition hover:bg-slate-200 disabled:opacity-50 light:border light:border-slate-300 light:hover:bg-slate-100"
      >
        {loading ? "Conectando..." : "Continuar con Google"}
      </button>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
