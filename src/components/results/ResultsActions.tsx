import { motion } from "framer-motion"
import { RotateCcw, Plus, Trophy, Medal, ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/Button"

interface ResultsActionsProps {
  onRetry: () => void
  onExit: () => void
}

export function ResultsActions({ onRetry, onExit }: ResultsActionsProps) {
  const navigate = useNavigate()

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.9 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
    >
      <Button 
        onClick={onRetry}
        variant="outline"
        className="w-full h-full py-4 lg:col-span-1 border-border-strong hover:bg-surface-elevated"
      >
        <RotateCcw className="w-5 h-5 mr-2" />
        <span>Retry Challenge</span>
      </Button>

      <Button 
        onClick={() => {
          onExit() // Cleans up first, then navigates
        }}
        variant="primary"
        className="w-full h-full py-4 lg:col-span-1"
      >
        <Plus className="w-5 h-5 mr-2" />
        <span>New AI Challenge</span>
      </Button>

      <Button 
        onClick={() => {
          navigate("/dashboard/leaderboard")
        }}
        variant="outline"
        className="w-full h-full py-4 lg:col-span-1 border-border-strong hover:bg-surface-elevated"
      >
        <Trophy className="w-5 h-5 mr-2" />
        <span>Leaderboard</span>
      </Button>

      <Button 
        onClick={() => {
          navigate("/dashboard/badges")
        }}
        variant="outline"
        className="w-full h-full py-4 lg:col-span-1 border-border-strong hover:bg-surface-elevated"
      >
        <Medal className="w-5 h-5 mr-2" />
        <span>View Badges</span>
      </Button>

      <Button 
        onClick={onExit}
        variant="outline"
        className="w-full h-full py-4 lg:col-span-1 sm:col-span-2 lg:col-span-1 border-border-strong hover:bg-surface-elevated"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        <span>Dashboard</span>
      </Button>
    </motion.div>
  )
}
