import { useState } from "react";
import { Plus, Save, X } from "lucide-react";
import { noteColors } from "../utils/noteColors";

export default function NoteForm({
  initialNote,
  onSave,
  onCancel,
}) {
  const [title, setTitle] = useState(
    initialNote?.title ?? ""
  );

  const [content, setContent] = useState(
    initialNote?.content ?? ""
  );

  const [color, setColor] = useState(
    initialNote?.color ?? "purple"
  );

  const [error, setError] = useState("");

  const isEditing = Boolean(initialNote);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Please enter a title and note content.");
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim(),
      color,
    });

    setTitle("");
    setContent("");
    setColor("purple");
    setError("");
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">

      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          {isEditing ? "Edit Note" : "Create Note"}
        </h2>

        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel editing"
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label
            htmlFor="note-title"
            className="mb-2 block font-medium"
          >
            Note Title
          </label>

          <input
            id="note-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter note title"
            maxLength={100}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3"
          />
        </div>

        <div>
          <label
            htmlFor="note-content"
            className="mb-2 block font-medium"
          >
            Note Content
          </label>

          <textarea
            id="note-content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write your note here..."
            rows={6}
            required
            className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3"
          />
        </div>

        <fieldset>
          <legend className="mb-3 font-medium">
            Colour Tag
          </legend>

          <div className="flex flex-wrap gap-3">
            {noteColors.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.name}
                aria-pressed={color === item.id}
                onClick={() => setColor(item.id)}
                className={`h-9 w-9 rounded-full ${item.dot} ${
                  color === item.id
                    ? "ring-2 ring-slate-900 ring-offset-2"
                    : ""
                }`}
              />
            ))}
          </div>
        </fieldset>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 font-semibold text-white hover:bg-purple-700"
        >
          {isEditing ? <Save size={20} /> : <Plus size={20} />}

          {isEditing ? "Save Changes" : "Create Note"}
        </button>

      </form>
    </section>
  );
}