import React from 'react'

const Note = ({ note, onOpen, onDelete }) => {
    return (
        <li className="border rounded p-4 bg-white shadow-sm">
            <h3 className="font-semibold text-lg truncate">{note.title}</h3>
            <p className="text-sm text-gray-700 line-clamp-3 my-2">{note.content}</p>
            <div className="text-xs text-gray-500 mb-3">
                <div>Category: {note.category}</div>
                <div>Created: {note.dateCreated}</div>
                <div>Modified: {note.lastModified}</div>
            </div>
            <div className="flex gap-2">
                <button onClick={onOpen} className="flex-1 bg-blue-600 text-white py-1 rounded">Open</button>
                <button onClick={onDelete} className="bg-red-500 text-white py-1 px-3 rounded">Delete</button>
            </div>
        </li>
    )
}

export default Note
