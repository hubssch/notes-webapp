import './App.css'
import ControlersConsole from './components/ControlersConsole.jsx';
import NotesList from './Components/NotesList.jsx';

function App() {

  return (
    <>
      <titel id="title">Notes Webapp</titel>
      <NotesList></NotesList>
      <ControlersConsole />
    </>
  )
}

export default App
