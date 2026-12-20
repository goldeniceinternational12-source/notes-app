import { Pencil, Trash2, Calendar } from "lucide-react";
import { getNoteColor } from "../utils/noteColors";

export default function NoteCard({
  note,
  onEdit,
  onDelete,
}) {
  const color = getNoteColor(note.color);

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${note.title}"?`
    );

    if (confirmed) {
      onDelete(note.id);
    }
  }

  const formattedDate = new Date(
    note.updatedAt
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article
      className={`flex flex-col rounded-2xl border p-5 shadow-sm ${color.background} ${color.border}`}
    >

      <div className="mb-3 flex items-start justify-between gap-3">

        <h3 className="break-words text-lg font-bold text-slate-900">
          {note.title}
        </h3>

        <span className={`h-3 w-3 shrink-0 rounded-full ${color.dot}`} />
      </div>

      <p className="mb-5 flex-1 whitespace-pre-wrap break-words text-slate-700">
        {note.content}
      </p>

      <div className="mb-3 flex items-center gap-2 text-xs text-slate-600">
        <Calendar size={15} />
        <span>Updated {formattedDate}</span>
      </div>

      <div className="flex items-center justify-between border-t border-black/10 pt-3">

        <span className="text-xs font-medium text-slate-600">
          {color.name}
        </span>

        <div className="flex gap-2">

          <button
            type="button"
            onClick={() => onEdit(note)}
            aria-label={`Edit ${note.title}`}
            className="rounded-lg p-2 text-slate-700 hover:bg-white/60"
          >
            <Pencil size={18} />
          </button>

          <button
            type="button"
            onClick={handleDelete}
            aria-label={`Delete ${note.title}`}
            className="rounded-lg p-2 text-red-600 hover:bg-white/60"
          >
            <Trash2 size={18} />
          </button>

        </div>
      </div>

    </article>
  );
}