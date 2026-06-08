import { useState } from "react";

function App(){
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  const addNote = () => {
  if(note.trim() === "") return
  setNotes([...notes, note]);
  setNote("");
  }
  const deleteNote = (indexToDelete) =>{
    const newNotes = notes.filter((_, index) => index !== indexToDelete);
    setNotes(newNotes);
  }

  return (
    <div style={{padding: "20px"}}>
      <h1>Notes App</h1>
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="اكتب المهمة"></input>
      <button onClick={addNote}>اضافة المهمة</button>
     

      <ul>
        {notes.map((n, index) =>(
          <li key={index}>
            {n}
            <button onClick={() => deleteNote(index)}>حذف</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;