import { useState, useEffect } from "react";

export default function Notes() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    setNotes([...notes, note]);
    setNote("");
  };

  return (
    <div>
      <h2>Notes</h2>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <br />
      <button onClick={addNote}>Add Note</button>

      <ul>
        {notes.map((n, i) => (
          <li key={i}>{n}</li>
        ))}
      </ul>
    </div>
  );
}