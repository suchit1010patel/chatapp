import './App.css'
import Home from './pages/Home'
import Chat from './pages/chat'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat/:roomName" element={<Chat />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
