import { motion } from "framer-motion"
import { Trophy, TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { LeaderboardChange } from "@/lib/mock-results"

interface LeaderboardImpactProps {
  leaderboard: LeaderboardChange
}

export function LeaderboardImpact({ leaderboard }: LeaderboardImpactProps) {
  
  const isUp = leaderboard.rankChange > 0
  const isDown = leaderboard.rankChange < 0
  
  let changeColor = "text-foreground-muted"
  let bgChangeColor = "bg-surface"
  let Icon = Minus

  if (isUp) {
    changeColor = "text-success"
    bgChangeColor = "bg-success/10 border-success/20"
    Icon = TrendingUp
  } else if (isDown) {
    changeColor = "text-danger"
    bgChangeColor = "bg-danger/10 border-danger/20"
    Icon = TrendingDown
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="bg-card border border-border-subtle rounded-3xl p-6 relative overflow-hidden h-full flex flex-col"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full pointer-events-none" />
      
      <div className="flex items-center gap-3 mb-8 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Trophy className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-foreground font-bold tracking-tight">Leaderboard</h3>
          <span className="text-sm text-foreground-muted">Global Ranking</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 mb-8">
        <span className="text-sm text-foreground-muted font-medium mb-2">New Rank</span>
        <motion.div 
          className="flex items-baseline text-foreground"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.8 }}
        >
          <span className="text-2xl text-foreground-subtle font-medium mr-1">#</span>
          <span className="text-5xl font-bold tracking-tight">{leaderboard.newRank}</span>
        </motion.div>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-3 relative z-10">
        <div className="bg-surface border border-border-subtle rounded-xl p-3 flex flex-col items-center text-center">
          <span className="text-[10px] uppercase tracking-wider text-foreground-subtle mb-1">Previous</span>
          <span className="text-lg font-bold text-foreground-muted">#{leaderboard.previousRank}</span>
        </div>
        <div className={`border rounded-xl p-3 flex flex-col items-center text-center ${bgChangeColor}`}>
          <span className={`text-[10px] uppercase tracking-wider mb-1 ${changeColor}`}>Change</span>
          <div className="flex items-center gap-1">
            <Icon className={`w-4 h-4 ${changeColor}`} />
            <span className={`text-lg font-bold ${changeColor}`}>
              {Math.abs(leaderboard.rankChange)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
