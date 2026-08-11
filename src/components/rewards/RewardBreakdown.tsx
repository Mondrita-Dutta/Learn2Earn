import { motion } from "framer-motion"
import { Target } from "lucide-react"
import type { RewardBreakdownItem } from "@/lib/mock-rewards"

interface RewardBreakdownProps {
  breakdown: RewardBreakdownItem[]
}

export function RewardBreakdown({ breakdown }: RewardBreakdownProps) {
  
  const getDifficultyColor = (diff: string) => {
    switch(diff) {
      case "Easy": return "text-success bg-success/20"
      case "Medium": return "text-warning bg-warning/20"
      case "Hard": return "text-danger bg-danger/20"
      default: return "text-foreground-subtle bg-zinc-500/20"
    }
  }

  const getDifficultyBarColor = (diff: string) => {
    switch(diff) {
      case "Easy": return "bg-success"
      case "Medium": return "bg-warning"
      case "Hard": return "bg-danger"
      default: return "bg-zinc-500"
    }
  }

  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <Target className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground leading-tight">Reward Breakdown</h3>
          <p className="text-xs text-foreground-muted">Earnings by challenge difficulty</p>
        </div>
      </div>

      <div className="space-y-6">
        {breakdown.map((item, idx) => {
          const progressPercentage = Math.min((item.totalXlmEarned / item.maximumPossible) * 100, 100)
          
          return (
            <motion.div 
              key={item.difficulty}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="flex justify-between items-end mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${getDifficultyColor(item.difficulty)}`}>
                    {item.difficulty}
                  </span>
                  <span className="text-sm font-medium text-foreground-muted hidden sm:inline">
                    {item.challengesCompleted} challenges
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-foreground">{item.totalXlmEarned} XLM</span>
                  <span className="text-xs text-foreground-subtle ml-1">/ {item.maximumPossible} max</span>
                </div>
              </div>
              
              <div className="h-3 w-full bg-surface-elevated rounded-full overflow-hidden border border-border-subtle">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercentage}%` }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                  className={`h-full rounded-full ${getDifficultyBarColor(item.difficulty)} relative overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                </motion.div>
              </div>
              
              <div className="flex justify-between mt-1.5 text-xs">
                <span className="text-foreground-subtle">Avg. Score: {item.averageScore}%</span>
                <span className="text-foreground-subtle">{progressPercentage.toFixed(0)}% of max potential</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
