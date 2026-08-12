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
      case "Outstanding":
      case "Excellent": return "text-success"
      case "Good": return "text-warning"
      case "Getting Started": return "text-warning"
      default: return "text-danger"
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border-subtle rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-sm"
    >
      
      <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
        
        {/* Ring Section */}
        <div className="flex-shrink-0 flex flex-col items-center gap-4">
          <PerformanceRing accuracy={stats.accuracy} />
          <div className="text-center">
            <span className="text-xs font-bold text-foreground-subtle uppercase tracking-wider block mb-1">Performance Rating</span>
            <span className={`text-xl font-bold ${getRatingColor(stats.rating)}`}>
              {stats.rating}
            </span>
          </div>
        </div>

        {/* Stats Section */}
        <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-4">
          <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center mb-4">
              <Target className="w-4 h-4 text-foreground-muted" />
            </div>
            <span className="text-3xl font-bold text-foreground mb-1 tracking-tight">
              {stats.score} <span className="text-xl text-foreground-subtle font-medium">/ {stats.total}</span>
            </span>
            <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider">Final Score</span>
          </div>

          <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-8 h-8 rounded-full bg-success/10 border border-success/20 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-4 h-4 text-success" />
            </div>
            <span className="text-3xl font-bold text-success mb-1 tracking-tight">{stats.correct}</span>
            <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider">Correct</span>
          </div>

          <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="w-8 h-8 rounded-full bg-danger/10 border border-danger/20 flex items-center justify-center mb-4">
              <XCircle className="w-4 h-4 text-danger" />
            </div>
            <span className="text-3xl font-bold text-danger mb-1 tracking-tight">{stats.incorrect}</span>
            <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider">Incorrect</span>
          </div>

          <div className="bg-surface border border-border-subtle rounded-2xl p-5 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex gap-2 w-full mb-4 justify-center md:justify-start">
              <div className="w-8 h-8 rounded-full bg-warning/10 border border-warning/20 flex items-center justify-center">
                <MinusCircle className="w-4 h-4 text-warning" />
              </div>
              <div className="w-8 h-8 rounded-full bg-surface-elevated flex items-center justify-center">
                <Clock className="w-4 h-4 text-foreground-muted" />
              </div>
            </div>
            <div className="flex justify-between w-full px-2 sm:px-0">
              <div className="flex flex-col text-left">
                <span className="text-xl font-bold text-warning tracking-tight">{stats.skipped}</span>
                <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider">Skipped</span>
              </div>
              <div className="flex flex-col text-right">
                <span className="text-xl font-bold text-foreground-muted tracking-tight">{formatTime(stats.timeTakenMs)}</span>
                <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider">Time Taken</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  )
}
