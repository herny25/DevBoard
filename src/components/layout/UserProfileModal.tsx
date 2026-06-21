import { useAuth } from "../../contexts/AuthContext";

export function UserProfileModal({ onClose }: { onClose: () => void }) {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-lg border border-slate-700 bg-slate-800 p-6 light:border-slate-200 light:bg-white">
        <div className="mb-4 flex items-center gap-3">
          {user.photoURL ? (
            <img src={user.photoURL} alt="" className="h-12 w-12 rounded-full" />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-700 text-lg font-semibold text-slate-100 light:bg-slate-200 light:text-slate-700">
              {(user.displayName ?? user.email ?? "?").charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <h2 className="text-lg font-bold text-slate-100 light:text-slate-900">
              {user.displayName ?? "Sin nombre"}
            </h2>
            <p className="text-sm text-slate-400 light:text-slate-500">
              {user.email ?? "Sin contacto registrado"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-md bg-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-600 light:bg-slate-200 light:hover:bg-slate-300"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
