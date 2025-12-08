import React from 'react'

const ControlersConsole = ({ onCreateClick }) => {
    return (
        <button
            onClick={onCreateClick}
            className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg"
        >
            CREATE
        </button>
    )
}

export default ControlersConsole
