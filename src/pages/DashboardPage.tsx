import { useState } from "react";
import { Navbar } from "../components/layout/Navbar";
import { BoardList } from "../components/boards/BoardList";
import { BoardSearchByCode } from "../components/boards/BoardSearchByCode";
import { CreateBoardModal } from "../components/boards/CreateBoardModal";
import { useBoards } from "../hooks/useBoards";

export function DashboardPage() {
  const { ownedBoards, memberBoards, discoverableBoards, loading } = useBoards();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 light:bg-slate-50 light:text-slate-900">
      <Navbar />
      <div className="p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Tus boards</h1>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 light:bg-slate-900 light:text-white light:hover:bg-slate-700"
          >
            Nuevo board
          </button>
        </div>

        <BoardSearchByCode />

        {loading ? (
          <p className="text-slate-400 light:text-slate-500">
            Cargando boards...
          </p>
        ) : (
          <div className="flex flex-col gap-8">
            <section>
              <h2 className="mb-3 text-lg font-semibold">Boards propios</h2>
              <BoardList
                boards={ownedBoards}
                emptyMessage="No creaste ningún board todavía."
              />
            </section>

            <section>
              <h2 className="mb-3 text-lg font-semibold">
                Boards donde colaborás
              </h2>
              <BoardList
                boards={memberBoards}
                emptyMessage="Todavía no eres member de ningún board."
              />
            </section>

            <section>
              <h2 className="mb-3 text-lg font-semibold">
                Boards públicos para descubrir
              </h2>
              <BoardList
                boards={discoverableBoards}
                emptyMessage="No hay otros boards públicos por ahora."
              />
            </section>
          </div>
        )}
      </div>

      {isModalOpen && (
        <CreateBoardModal onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
}
