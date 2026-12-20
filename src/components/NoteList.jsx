import { FileText } from "lucide-react";
import NoteCard from "./NoteCard";

export default function NoteList({
  notes,
  onEdit,
  onDelete,
}) {
  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 px-4 py-16 text-center">

        <FileText size={48} className="text-slate-400" />

        <h3 className="mt-4 text-lg font-semibold">
          No notes found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Create a note or change your search filters.
        </p>

      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}