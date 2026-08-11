import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { LandingPage } from "@/pages/LandingPage"
import { DashboardLayout } from "@/components/dashboard/Layout"
import { Dashboard } from "@/pages/Dashboard"
import { ChallengesPage } from "@/pages/Challenges"
import { TopicDetails } from "@/pages/TopicDetails"
import { Leaderboard } from "@/pages/Leaderboard"
import { Profile } from "@/pages/Profile"
import { Rewards } from "@/pages/Rewards"
import { Settings } from "@/pages/Settings"
import { QuizLayout } from "@/components/quiz/QuizLayout"
import { QuizFlow } from "@/pages/QuizFlow"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        {/* Main Dashboard routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="challenges" element={<ChallengesPage />} />
          <Route path="challenges/:topicId" element={<TopicDetails />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="rewards" element={<Rewards />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Dedicated Challenge/Quiz Flow route */}
        <Route path="/challenge" element={<QuizLayout />}>
          <Route path=":topicId" element={<QuizFlow />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
