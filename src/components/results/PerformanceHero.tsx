import { motion } from "framer-motion"
import { Clock, CheckCircle2, XCircle, MinusCircle, Target } from "lucide-react"
import { PerformanceRing } from "./PerformanceRing"
import type { PerformanceStats } from "@/lib/mock-results"

interface PerformanceHeroProps {
  stats: PerformanceStats
}

export function PerformanceHero({ stats }: PerformanceHeroProps) {
  
  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes}m ${seconds}s`
  }

  // Get color based on rating
  const getRatingColor = (rating: string) => {
    switch (rating) {
      case "Outstanding": return "text-primary"
      case "Excellent": return "text-success"
      case "Good": return "text-info"
      case "Getting Started": return "text-warning"
      default: return "text-danger"
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border-subtle rounded-3xl p-8 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
        
        {/* Ring Section */}
        <div className="flex-shrink-0 flex flex-col items-center gap-4">
          <PerformanceRing accuracy={stats.accuracy} />
          <div className="text-center">
            <span className="text-sm text-foreground-muted block mb-1">Performance Rating</span>
            <span className={`text-xl font-bold ${getRatingColor(stats.rating)}`}>
              {stats.rating}
            </span>
          </div>
        </div>

        {/* Stats Section */}
        <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-4">
          <div className="bg-surface border border-border-subtle rounded-2xl p-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center mb-3">
              <Target className="w-5 h-5 text-foreground-muted" />
            </div>
            <span className="text-3xl font-bold text-foreground mb-1">
              {stats.score} <span className="text-xl text-foreground-subtle">/ {stats.total}</span>
            </span>
            <span className="text-sm text-foreground-muted font-medium">Final Score</span>
          </div>

          <div className="bg-surface border border-border-subtle rounded-2xl p-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-5 h-5 text-success" />
            </div>
            <span className="text-3xl font-bold text-success mb-1">{stats.correct}</span>
            <span className="text-sm text-foreground-muted font-medium">Correct</span>
          </div>

          <div className="bg-surface border border-border-subtle rounded-2xl p-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-10 h-10 rounded-full bg-danger/10 flex items-center justify-center mb-3">
              <XCircle className="w-5 h-5 text-danger" />
            </div>
            <span className="text-3xl font-bold text-danger mb-1">{stats.incorrect}</span>
            <span className="text-sm text-foreground-muted font-medium">Incorrect</span>
          </div>

          <div className="bg-surface border border-border-subtle rounded-2xl p-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex gap-2 w-full mb-3">
              <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center">
                <MinusCircle className="w-5 h-5 text-warning" />
              </div>
              <div className="w-10 h-10 rounded-full bg-info/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-info" />
              </div>
            </div>
            <div className="flex justify-between w-full">
              <div className="flex flex-col text-left">
                <span className="text-xl font-bold text-warning">{stats.skipped}</span>
                <span className="text-xs text-foreground-muted font-medium">Skipped</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-xl font-bold text-info">{formatTime(stats.timeTakenMs)}</span>
                <span className="text-xs text-foreground-muted font-medium">Time Taken</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  )
}
