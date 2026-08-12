import { motion } from "framer-motion"
import { Coins, AlertCircle, Info } from "lucide-react"
import type { RewardResult } from "@/lib/mock-results"

interface XlmRewardCardProps {
  reward: RewardResult
}

export function XlmRewardCard({ reward }: XlmRewardCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-card border border-border-subtle rounded-3xl p-6 relative overflow-hidden flex flex-col h-full shadow-sm"
    >
      <div className="flex items-center gap-3 mb-8 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-warning/10 border border-warning/20 flex items-center justify-center">
          <Coins className="w-5 h-5 text-warning" />
        </div>
        <div>
          <h3 className="text-foreground font-bold tracking-tight">Challenge Reward</h3>
          <span className="text-[10px] uppercase font-bold tracking-wider text-foreground-subtle">Based on accuracy</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center mb-8 relative z-10">
        <motion.div 
          className="flex items-baseline gap-2 text-warning"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.6 }}
        >
          <span className="text-5xl font-bold tracking-tight">+{reward.earnedReward}</span>
          <span className="text-xl font-bold">{reward.currency}</span>
        </motion.div>
      </div>

      <div className="space-y-3 relative z-10 mt-auto">
        <div className="flex justify-between items-center text-sm p-3 bg-surface rounded-xl border border-border-subtle">
          <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider">Entry Fee</span>
          <span className="text-foreground font-medium">{reward.entryFee} {reward.currency}</span>
        </div>
        <div className="flex justify-between items-center text-sm p-3 bg-surface rounded-xl border border-border-subtle">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider">Maximum Possible</span>
            <div className="group relative">
              <Info className="w-3.5 h-3.5 text-foreground-subtle cursor-help" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-surface-elevated text-xs text-foreground rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                Max reward is capped based on the selected difficulty.
              </div>
            </div>
          </div>
          <span className="text-foreground font-medium">{reward.maxReward} {reward.currency}</span>
        </div>
        
        <div className="flex items-center justify-between mt-4 p-3 rounded-xl bg-surface border border-border-subtle">
          <div className="flex items-center gap-2 text-warning">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Status</span>
          </div>
          <span className="text-xs font-semibold text-foreground-muted">Processing...</span>
        </div>
      </div>
    </motion.div>
  )
}
