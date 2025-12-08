import React, { useState, useEffect } from 'react'

const Sidebar = ({ isOpen, onClose, categories = [], notes = [], onSelectCategory, onSelectNote }) => {
    const [activeCategory, setActiveCategory] = useState(null)

    useEffect(() => {
        if (!isOpen) setActiveCategory(null)
    }, [isOpen])

    const notesForActive = activeCategory ? notes.filter(n => n.category === activeCategory) : []

    return (
        <>
            {isOpen && <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose} />}

            <aside className={`fixed top-0 left-0 h-full w-72 bg-white shadow-lg z-50 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-4 border-b flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Categories</h3>
                    <button onClick={onClose} className="text-gray-600">✕</button>
                </div>

                <div className="p-4">
                    <button
                        onClick={() => { setActiveCategory(null); onSelectCategory(null); }}
                        className={`w-full text-left px-3 py-2 rounded ${activeCategory === null ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
                    >
                        All Notes
                    </button>

                    <div className="mt-4 space-y-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => { setActiveCategory(cat); onSelectCategory(cat); }}
                                className={`w-full text-left px-3 py-2 rounded ${activeCategory === cat ? 'bg-blue-600 text-white' : 'hover:bg-gray-100'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {activeCategory && (
                        <div className="mt-6">
                            <h4 className="font-semibold mb-2">{activeCategory} notes</h4>
                            <ul className="space-y-2 max-h-64 overflow-auto">
                                {notesForActive.map(n => (
                                    <li key={n.id}>
                                        <button
                                            onClick={() => { onSelectNote(n); onClose(); }}
                                            className="w-full text-left px-2 py-1 hover:bg-gray-100 rounded"
                                        >
                                            {n.title}
                                        </button>
                                    </li>
                                ))}
                                {notesForActive.length === 0 && <li className="text-sm text-gray-500">No notes</li>}
                            </ul>
                        </div>
                    )}
                </div>
            </aside>
        </>
    )
}

export default Sidebar
