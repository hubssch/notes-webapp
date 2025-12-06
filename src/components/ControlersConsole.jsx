import React from "react";

const ControlersConsole = ({ onCreateClick }) => {
    return (
        <button
            onClick={onCreateClick}
            className="fixed bottom-10 right-10 border-2 border-black p-5 rounded-md bg-gray-200 hover:bg-gray-300 cursor-pointer font-bold text-lg transition"
        >
            CREATE
        </button>
    )
}

export default ControlersConsole;