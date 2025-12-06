import React from "react";

const Note = ({ note, onDelete }) => {
    return (
        <li className="border-2 border-amber-600 rounded-md p-4 bg-white hover:shadow-lg transition">
            <h2 className="font-bold text-lg mb-2 truncate">{note.title}</h2>
            <p className="text-sm mb-4 line-clamp-3 text-gray-700">{note.content}</p>

            <div className="text-xs text-gray-500 mb-3">
                <div>
                    <span className="font-semibold text-gray-600">Category:</span> {note.category}
                </div>
                <div>
                    <span className="font-semibold text-gray-600">Created:</span> {note.dateCreated}
                </div>
                <div>
                    <span className="font-semibold text-gray-600">Modified:</span> {note.lastModified}
                </div>
            </div>

            <button
                onClick={() => onDelete(note.id)}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-1 px-2 rounded-md text-sm transition"
            >
                Delete
            </button>
        </li>
    );
}

export default Note;