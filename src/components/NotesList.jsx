import React from 'react'
import Note from './Note.jsx'

const NotesList = ({ notes = [], onOpenNote, onDelete }) => {
    return (
        <div>
            {notes.length === 0 ? (
                <p className="text-gray-500">Brak notatek. Stwórz nową notatkę.</p>
            ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {notes.map(n => (
                        <Note key={n.id} note={n} onOpen={() => onOpenNote && onOpenNote(n)} onDelete={() => onDelete && onDelete(n.id)} />
                    ))}
                </ul>
            )}
        </div>
    )
}

export default NotesList
