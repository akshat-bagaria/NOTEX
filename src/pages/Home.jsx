import { useState, useEffect } from 'react';
import Card from '../components/Card';

function Home() {

  const [notes, setNotes] = useState([]);
  const [currentNote, setcurrentNote] = useState({ title: "", desc: "" });

  useEffect(() => {
    const localnotes = localStorage.getItem("notes");
    if (localnotes) {
      setNotes(JSON.parse(localnotes))
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotes([...notes, currentNote])
    setcurrentNote({ title: "", desc: "" });
    localStorage.setItem("notes", JSON.stringify([...notes, currentNote]))
  }

  const deleteNote = (title) => {
    setNotes(notes.filter(item => item.title !== title))
    localStorage.setItem("notes", JSON.stringify(notes.filter(item => item.title != title)))
  }

  const handleChange = (e) => {
    setcurrentNote({ ...currentNote, [e.target.name]: e.target.value })
  }

  return (
    <>
      <main>
        <h1>Create Your Note</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor='title'>Title</label>
            <input required value={currentNote.title} onChange={handleChange} type="text" name='title' id='title' />
          </div>
          <div>
            <label htmlFor="desc">Description</label>
            <textarea onChange={handleChange} name="desc" id="desc" value={currentNote.desc} required></textarea>
          </div>
          <button className="submit">Submit</button>
        </form>
      </main>
      <section className="note-section">
        <h2>Your Notes</h2>
        <div className="container">
          {notes && notes.map(note => {
            return <Card key={note.title} deleteNote={deleteNote} title={note.title} desc={note.desc} />
          })}
          {notes.length == 0 && <div>Add a note to continue</div>}
        </div>
      </section>
    </>
  )
}

export default Home