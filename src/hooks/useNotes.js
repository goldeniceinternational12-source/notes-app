import { useState, useEffect } from "react";

const STORAGE_KEY = "notespace-notes";

function loadNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Unable to load notes:", error);
    return [];
  }
}

export default function useNotes() {
  const [notes, setNotes] = useState(loadNotes);
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(notes)
      );

      setStorageError("");
    } catch (error) {
      console.error("Unable to save notes:", error);
      setStorageError("Unable to save notes in this browser.");
    }
  }, [notes]);

  function addNote(note) {
    const timestamp = new Date().toISOString();

    const newNote = {
      ...note,
      id: crypto.randomUUID(),
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    setNotes((previous) => [newNote, ...previous]);
  }

  function updateNote(id, updatedNote) {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === id
          ? {
              ...note,
              ...updatedNote,
              updatedAt: new Date().toISOString(),
            }
          : note
      )
    );
  }

  function deleteNote(id) {
    setNotes((previous) =>
      previous.filter((note) => note.id !== id)
    );
  }

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    storageError,
  };
}