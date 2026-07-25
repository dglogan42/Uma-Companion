import { useState } from 'react'

export interface Note {
  id: string
  text: string
  at: number
}

interface Props {
  notes: Note[]
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>
}

export function NotesView({ notes, setNotes }: Props) {
  const [draft, setDraft] = useState('')

  function addNote() {
    const text = draft.trim()
    if (!text) return
    setNotes((n) => [{ id: `${Date.now()}`, text, at: Date.now() }, ...n].slice(0, 100))
    setDraft('')
  }

  function remove(id: string) {
    setNotes((n) => n.filter((x) => x.id !== id))
  }

  return (
    <div className="notes-view">
      <header className="panel-header">
        <h2>Notes</h2>
        <p className="muted">Private scribbles saved locally.</p>
      </header>

      <form
        className="note-form"
        onSubmit={(e) => {
          e.preventDefault()
          addNote()
        }}
      >
        <label className="sr-only" htmlFor="note-input">
          New note
        </label>
        <textarea
          id="note-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write something for later…"
          rows={3}
        />
        <button type="submit" className="btn btn-primary" disabled={!draft.trim()}>
          Save note
        </button>
      </form>

      <ul className="note-list">
        {notes.length === 0 && <li className="muted empty">No notes yet.</li>}
        {notes.map((n) => (
          <li key={n.id} className="note-card">
            <p>{n.text}</p>
            <div className="note-meta">
              <time dateTime={new Date(n.at).toISOString()}>
                {new Date(n.at).toLocaleString([], {
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </time>
              <button type="button" className="linkish" onClick={() => remove(n.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
