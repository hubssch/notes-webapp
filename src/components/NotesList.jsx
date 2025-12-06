import React from "react";
import Note from "./Note.jsx";

const NotesList = ({ notes, onDelete, selectedCategory }) => {
    return (
        <div>
            {selectedCategory && (
                <h2 className="text-2xl font-bold mb-4">
                    {selectedCategory} Notes
                </h2>
            )}

            {notes.length === 0 ? (
                <p className="text-gray-500 text-lg pt-10">
                    No notes available. Create one to get started!
                </p>
            ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-10">
                    {notes.map((note) => (
                        <Note
                            key={note.id}
                            note={note}
                            onDelete={onDelete}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}

export default NotesList;