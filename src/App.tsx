import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { LandingPage } from "@/pages/LandingPage"
import { DashboardLayout } from "@/components/dashboard/Layout"
import { Dashboard } from "@/pages/Dashboard"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          {/* Placeholder for other routes */}
        </Route>
      </Routes>
    </Router>
  )
}

export default App
