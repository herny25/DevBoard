import { useState, type FormEvent } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../lib/firebase";
import { ensureUserDocument } from "../../lib/users";

type Mode = "login" | "register";

export function EmailLoginForm() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result =
        mode === "register"
          ? await createUserWithEmailAndPassword(auth, email, password)
          : await signInWithEmailAndPassword(auth, email, password);
      await ensureUserDocument(result.user, "password");
    } catch {
      setError(
        mode === "register"
          ? "No se pudo crear la cuenta. Verifica los datos e intenta de nuevo."
          : "No se pudo iniciar sesión. Verifica tus credenciales.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="email"
        required
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
      />
      <input
        type="password"
        required
        minLength={6}
        placeholder="Contraseña"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-slate-400 focus:outline-none light:border-slate-300 light:bg-white light:text-slate-900 light:placeholder:text-slate-400 light:focus:border-slate-500"
      />

      <button
        type="submit"
        disabled={loading}
        className="rounded-md bg-white px-4 py-2 font-medium text-slate-900 transition hover:bg-slate-200 disabled:opacity-50 light:bg-slate-900 light:text-white light:hover:bg-slate-700"
      >
        {loading
          ? "Procesando..."
          : mode === "register"
            ? "Crear cuenta"
            : "Iniciar sesión"}
      </button>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        type="button"
        onClick={() => setMode(mode === "register" ? "login" : "register")}
        className="text-sm text-slate-400 hover:text-slate-200 light:text-slate-500 light:hover:text-slate-900"
      >
        {mode === "register"
          ? "¿Ya tienes cuenta? Inicia sesión"
          : "¿No tienes cuenta? Regístrate"}
      </button>
    </form>
  );
}
