import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Welcome from './pages/Welcome'
import LoveLetter from './pages/LoveLetter'
import Memories from './pages/Memories'
import Proposal from './pages/Proposal'
import Success from './pages/Success'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/letter" element={<LoveLetter />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/proposal" element={<Proposal />} />
        <Route path="/forever" element={<Success />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
