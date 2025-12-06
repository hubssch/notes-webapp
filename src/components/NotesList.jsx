import React from "react";
import Note from "./Note.jsx";

const NotesList = () => {
    return (
        <ul className="pt-10">
            <Note />
            <Note />
        </ul >
    )
}

export default NotesList;