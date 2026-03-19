import { useState, useEffect } from "react";

export default function NoteModal({ onClose, onSave, editNote }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (editNote) setText(editNote.text);
  }, [editNote]);

  return (
    <div className="modal">
      <div className="box">
        <h3>{editNote ? "EDIT NOTE" : "NEW NOTE"}</h3>

        <input
          placeholder="Input your note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="actions">
          <button onClick={onClose}>CANCEL</button>
          <button onClick={() => onSave(text)}>DONE</button>
        </div>
      </div>
    </div>
  );
}

