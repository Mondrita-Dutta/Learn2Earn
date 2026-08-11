import { motion } from "framer-motion"
import { RotateCcw, Plus, Trophy, Medal, ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"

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
      <button 
        onClick={onRetry}
        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-primary text-black font-bold hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.5)] lg:col-span-1"
      >
        <RotateCcw className="w-5 h-5" />
        <span>Retry Challenge</span>
      </button>

      <button 
        onClick={() => {
          onExit() // Cleans up first, then navigates
        }}
        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-surface border border-border-strong text-foreground font-medium hover:bg-surface-elevated transition-colors lg:col-span-1"
      >
        <Plus className="w-5 h-5 text-foreground-muted" />
        <span>New AI Challenge</span>
      </button>

      <button 
        onClick={() => {
          navigate("/dashboard/leaderboard")
        }}
        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-surface border border-border-strong text-foreground font-medium hover:bg-surface-elevated transition-colors lg:col-span-1"
      >
        <Trophy className="w-5 h-5 text-foreground-muted" />
        <span>Leaderboard</span>
      </button>

      <button 
        onClick={() => {
          navigate("/dashboard/badges")
        }}
        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-surface border border-border-strong text-foreground font-medium hover:bg-surface-elevated transition-colors lg:col-span-1"
      >
        <Medal className="w-5 h-5 text-foreground-muted" />
        <span>View Badges</span>
      </button>

      <button 
        onClick={onExit}
        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-surface border border-border-strong text-foreground font-medium hover:bg-surface-elevated transition-colors lg:col-span-1 sm:col-span-2 lg:col-span-1"
      >
        <ArrowLeft className="w-5 h-5 text-foreground-muted" />
        <span>Back to Dashboard</span>
      </button>
    </motion.div>
  )
}
