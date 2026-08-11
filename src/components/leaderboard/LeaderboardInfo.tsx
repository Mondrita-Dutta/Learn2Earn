import { useState } from "react"
import { Info, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export function LeaderboardInfo() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-card border border-border-subtle rounded-3xl overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Info className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-foreground font-bold tracking-tight">Leaderboard Rules</h3>
            <p className="text-sm text-foreground-muted">How rankings and metrics are calculated</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-foreground-subtle" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 border-t border-border-subtle mt-2 space-y-4 text-sm text-foreground-muted">
              <div className="p-4 bg-surface rounded-xl">
                <span className="text-foreground font-medium block mb-1">XP & Accuracy</span>
                XP is earned by completing challenges. Your accuracy heavily influences the XP multiplier. Maintaining high accuracy is the fastest way to climb the global ranks.
              </div>
              <div className="p-4 bg-surface rounded-xl">
                <span className="text-foreground font-medium block mb-1">Rank Resets</span>
                Weekly rankings reset every Sunday at midnight UTC. Monthly rankings reset on the 1st of every month. Global rankings are lifetime and never reset.
              </div>
              <div className="p-4 bg-surface rounded-xl">
                <span className="text-foreground font-medium block mb-1">Rewards</span>
                XLM rewards shown are estimates based on your accuracy and the challenge difficulty. Rewards are distributed periodically via the Stellar network.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
