import { useState } from "react";
import NoteModal from "./NoteModel";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [theme, setTheme] = useState("light");
  const [filter, setFilter] = useState("all");
  const [editNote, setEditNote] = useState(null);

  const addOrUpdateNote = (text) => {

    if (editNote) {
      setNotes(
        notes.map((n) =>
          n.id === editNote.id ? { ...n, text } : n
        )
      );
      setEditNote(null);
    } else {
      setNotes([...notes, { id: Date.now(), text, done: false }]);
    }
    setShowModal(false);
  };

  const toggleDone = (id) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, done: !n.done } : n
      )
    );
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const filteredNotes = notes
    .filter((n) =>
      n.text.toLowerCase().includes(search.toLowerCase())
    )
    .filter((n) => {
      if (filter === "complete") return n.done;
      if (filter === "incomplete") return !n.done;
      return true;
    });

   function NoteItem({ note, onToggle, onDelete, onEdit }) {
  return (
    <div className="item">
      <input
        type="checkbox"
        checked={note.done}
        onChange={() => onToggle(note.id)}
      />

      <span className={note.done ? "done" : ""}>
        {note.text}
      </span>

      <div className="icons">
        <button onClick={() => onEdit(note)}>✏️</button>
        <button onClick={() => onDelete(note.id)}>🗑️</button>
      </div>
    </div>
  );
}

  return (
    <div className={`app ${theme}`}>
      <h2>TODO LIST</h2>

      <div className="top">
        <input
          placeholder="Search note..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="complete">Complete</option>
          <option value="incomplete">Incomplete</option>
        </select>

        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          🌙
        </button>
      </div>

      <div className="list">
        {filteredNotes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            onToggle={toggleDone}
            onDelete={deleteNote}
            onEdit={(note) => {
              setEditNote(note);
              setShowModal(true);
            }}
          />
        ))}
      </div>

      <button className="add" onClick={() => setShowModal(true)}>
        +
      </button>

      {showModal && (
        <NoteModal
          onClose={() => {
            setShowModal(false);
            setEditNote(null);
          }}
          onSave={addOrUpdateNote}
          editNote={editNote}
        />
      )}
    </div>
  );
}
