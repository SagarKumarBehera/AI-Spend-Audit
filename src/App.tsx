import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from '@/pages/LandingPage'
import AuditFormPage from '@/pages/AuditFormPage'
import ResultsPage from '@/pages/ResultsPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-foreground font-sans antialiased">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/audit" element={<AuditFormPage />} />
          <Route path="/results/:id" element={<ResultsPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
