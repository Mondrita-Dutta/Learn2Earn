import { motion } from "framer-motion"
import { Check, Sparkles, Coins, Medal, TrendingUp, TrendingDown } from "lucide-react"
import type { QuizResult } from "@/lib/mock-results"

interface ResultsSummaryProps {
  result: QuizResult
}

export function ResultsSummary({ result }: ResultsSummaryProps) {
  const newBadgesCount = result.badges.filter(b => b.isNewlyUnlocked).length

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="bg-card border border-border-subtle rounded-3xl p-6"
    >
      <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center shrink-0">
            <Check className="w-5 h-5 text-success" />
          </div>
          <span className="text-foreground font-bold tracking-tight">Challenge Completed</span>
        </div>

        <div className="hidden md:block w-px h-8 bg-surface-elevated" />

        <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">+{result.xp.earnedXp} XP</span>
          </div>
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-success" />
            <span className="text-sm font-medium text-foreground">+{result.reward.earnedReward} XLM</span>
          </div>
          {newBadgesCount > 0 && (
            <div className="flex items-center gap-2">
              <Medal className="w-4 h-4 text-warning" />
              <span className="text-sm font-medium text-foreground">{newBadgesCount} Badge{newBadgesCount > 1 ? 's' : ''}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            {result.leaderboard.rankChange > 0 ? (
              <TrendingUp className="w-4 h-4 text-success" />
            ) : (
              <TrendingDown className="w-4 h-4 text-danger" />
            )}
            <span className="text-sm font-medium text-foreground">
              {Math.abs(result.leaderboard.rankChange)} Ranks
            </span>
          </div>
        </div>

      </div>
    </motion.div>
  )
}
