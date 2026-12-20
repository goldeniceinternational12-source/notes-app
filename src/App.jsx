import { useState } from "react";

import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import SearchBar from "./components/SearchBar";
import ColorFilter from "./components/ColorFilter";

import useNotes from "./hooks/useNotes";

export default function App() {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    storageError,
  } = useNotes();

  const [search, setSearch] = useState("");
  const [selectedColor, setSelectedColor] = useState("all");
  const [editingNote, setEditingNote] = useState(null);

  function handleSave(noteData) {
    if (editingNote) {
      updateNote(editingNote.id, noteData);
    } else {
      addNote(noteData);
    }

    setEditingNote(null);
    setSearch("");
    setSelectedColor("all");
  }

  function handleEdit(note) {
    setEditingNote(note);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    deleteNote(id);

    if (editingNote?.id === id) {
      setEditingNote(null);
    }
  }

  const searchTerm = search.trim().toLowerCase();

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchTerm) ||
      note.content.toLowerCase().includes(searchTerm);

    const matchesColor =
      selectedColor === "all" ||
      note.color === selectedColor;

    return matchesSearch && matchesColor;
  });

  return (
    <div className="min-h-screen bg-slate-50">

      <Header totalNotes={notes.length} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">

        {storageError && (
          <p
            role="alert"
            className="rounded-xl bg-red-100 p-4 text-red-700"
          >
            {storageError}
          </p>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-[340px_1fr]">

          <NoteForm
            key={editingNote?.id ?? "new"}
            initialNote={editingNote}
            onSave={handleSave}
            onCancel={() => setEditingNote(null)}
          />

          <section className="min-w-0 space-y-5">

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                My Notes
              </h2>

              <p className="text-sm text-slate-500">
                {filteredNotes.length} of {notes.length} notes
              </p>
            </div>

            <SearchBar
              search={search}
              onSearchChange={setSearch}
            />

            <ColorFilter
              selectedColor={selectedColor}
              onColorChange={setSelectedColor}
            />

            <NoteList
              notes={filteredNotes}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />

          </section>

        </div>

      </main>

      <footer className="py-6 text-center text-sm text-slate-500">
        NoteSpace · Built with React and Tailwind CSS
      </footer>

    </div>
  );
}