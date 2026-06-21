import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../hooks/useTheme";
import { UserProfileModal } from "./UserProfileModal";

export function Navbar() {
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between border-b border-slate-700 bg-slate-800 px-6 py-3 light:border-slate-200 light:bg-white">
      <span className="font-bold text-slate-100 light:text-slate-900">
        DevBoard
      </span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setIsProfileOpen(true)}
          className="text-sm text-slate-300 hover:text-slate-100 light:text-slate-700 light:hover:text-slate-900"
        >
          {user?.displayName ?? user?.email ?? user?.uid}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-md bg-slate-700 px-3 py-1.5 text-sm font-medium hover:bg-slate-600 light:bg-slate-200 light:hover:bg-slate-300"
        >
          {theme === "dark" ? "☀️ Claro" : "🌙 Oscuro"}
        </button>
        <button
          type="button"
          onClick={() => signOut()}
          className="rounded-md bg-slate-700 px-3 py-1.5 text-sm font-medium hover:bg-slate-600 light:bg-slate-200 light:hover:bg-slate-300"
        >
          Cerrar sesión
        </button>
      </div>

      {isProfileOpen && (
        <UserProfileModal onClose={() => setIsProfileOpen(false)} />
      )}
    </nav>
  );
}
