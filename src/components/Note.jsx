import React from "react";


const Note = () => {

    const note = {
        title: "Sample Note Title",
        content: "This is the content of the sample note. It can be multiple lines long and contain various information.",
        category: "General",
        dateCreated: "2024-06-15",
        lastModified: "2024-06-16"
    };

    return (
        <li className="border-3 border-amber-600 rounded-md w-124 h-44">
            <h2 className="font-bold text-lg mb-2">{note.title}</h2>
            <p className="text-sm mb-4">{note.content}</p>
            <div className="text-xs text-gray-500"></div>
            <span>Created: {note.dateCreated}</span><br />
            <span>Last Modified: {note.lastModified}</span>
        </li>
    )
}

export default Note;