import { NotebookPen } from "lucide-react";

export default function Header({ totalNotes }) {
  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-6 sm:px-6">

        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-purple-600 p-3">
            <NotebookPen size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              NoteSpace
            </h1>

            <p className="text-sm text-slate-300">
              Your personal notes workspace
            </p>
          </div>
        </div>

        <div className="rounded-full bg-slate-800 px-4 py-2 text-sm">
          {totalNotes} {totalNotes === 1 ? "Note" : "Notes"}
        </div>

      </div>
    </header>
  );
}