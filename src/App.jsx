import './App.css'
import { useState } from 'react';
import ControlersConsole from './components/ControlersConsole.jsx';
import NotesList from './components/NotesList.jsx';
import NotesCategories from './components/NotesCategories.jsx';
import CreateNote from './components/CreateNote.jsx';

function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Sample Note Title",
      content: "This is the content of the sample note.",
      category: "General",
      dateCreated: "2024-06-15",
      lastModified: "2024-06-16"
    },
    {
      id: 2,
      title: "Another Note",
      content: "Another sample note content.",
      category: "Work",
      dateCreated: "2024-06-16",
      lastModified: "2024-06-17"
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  const handleCreateNote = (newNote) => {
    const note = {
      id: notes.length + 1,
      ...newNote,
      dateCreated: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0]
    };
    setNotes([...notes, note]);
    setIsCreatingNote(false);
  };

  const handleDeleteNote = (noteId) => {
    setNotes(notes.filter(note => note.id !== noteId));
  };

  const categories = [...new Set(notes.map(note => note.category))];

  const filteredNotes = selectedCategory
    ? notes.filter(note => note.category === selectedCategory)
    : notes;

  return (
    <>
      <header className="flex items-center justify-between bg-gray-800 text-white p-4 mb-4">
        <h1 className="text-2xl font-bold">Notes Webapp</h1>
        <button
          onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md"
        >
          ☰ Categories
        </button>
      </header>

      <div className="flex">
        <NotesCategories
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          isOpen={isCategoriesOpen}
          onToggle={() => setIsCategoriesOpen(!isCategoriesOpen)}
        />

        <div className="flex-1 p-4">
          {isCreatingNote ? (
            <CreateNote
              onSave={handleCreateNote}
              onCancel={() => setIsCreatingNote(false)}
            />
          ) : (
            <>
              <NotesList
                notes={filteredNotes}
                onDelete={handleDeleteNote}
                selectedCategory={selectedCategory}
              />
              <ControlersConsole
                onCreateClick={() => setIsCreatingNote(true)}
              />
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default App
