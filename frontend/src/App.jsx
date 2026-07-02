import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import Learn from './pages/Learn'
import Quiz from './pages/Quiz'
import CVBuilder from './pages/CVBuilder'
import Profile from './pages/Profile'
import InterviewPrep from './pages/InterviewPrep'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/quiz/:topic" element={<Quiz />} />
        <Route path="/cv-builder" element={<CVBuilder />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/interview-prep" element={<InterviewPrep />} />
      </Routes>
    </BrowserRouter>
  )
}