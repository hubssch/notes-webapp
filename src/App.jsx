import './App.css'
import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import NotesList from './components/NotesList.jsx'
import ControlersConsole from './components/ControlersConsole.jsx'
import NoteEditor from './components/NoteEditor.jsx'

function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Sample Note Title',
      content: 'This is the content of the sample note.',
      category: 'General',
      dateCreated: '2024-06-15',
      lastModified: '2024-06-16'
    },
    {
      id: 2,
      title: 'Work Note',
      content: 'Work-related note content',
      category: 'Work',
      dateCreated: '2024-06-16',
      lastModified: '2024-06-16'
    }
  ])

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [editingNote, setEditingNote] = useState(null)

  const categories = Array.from(new Set(notes.map(n => n.category)))

  const filteredNotes = selectedCategory ? notes.filter(n => n.category === selectedCategory) : notes

  const handleSave = (note) => {
    if (note.id) {
      setNotes(prev => prev.map(n => n.id === note.id ? { ...note, lastModified: new Date().toISOString().split('T')[0] } : n))
    } else {
      const newNote = {
        ...note,
        id: notes.length ? Math.max(...notes.map(n => n.id)) + 1 : 1,
        dateCreated: new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0]
      }
      setNotes(prev => [newNote, ...prev])
    }
    setEditingNote(null)
  }

  const handleDelete = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id))
    if (editingNote && editingNote.id === id) setEditingNote(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="flex items-center justify-between p-4 bg-white shadow">
        <h1 className="text-xl font-bold">Notes Webapp</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="px-3 py-1 bg-blue-600 text-white rounded"
          >
            Categories
          </button>
        </div>
      </header>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        categories={categories}
        notes={notes}
        onSelectCategory={(cat) => { setSelectedCategory(cat); setIsSidebarOpen(false) }}
        onSelectNote={(note) => { setEditingNote(note); setIsSidebarOpen(false) }}
      />

      <main className="p-6">
        {editingNote ? (
          <NoteEditor
            note={editingNote}
            onSave={handleSave}
            onCancel={() => setEditingNote(null)}
          />
        ) : (
          <>
            <NotesList
              notes={filteredNotes}
              onOpenNote={(note) => setEditingNote(note)}
              onDelete={handleDelete}
            />

            <ControlersConsole onCreateClick={() => setEditingNote({ title: '', content: '', category: categories[0] || 'General' })} />
          </>
        )}
      </main>
    </div>
  )
}

export default App
