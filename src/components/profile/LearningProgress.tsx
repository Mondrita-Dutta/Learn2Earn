import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

interface LearningProgressProps {
  currentLevel: number
  xpToNextLevel: number
  progressPercentage: number
}

export function LearningProgress({ currentLevel, xpToNextLevel, progressPercentage }: LearningProgressProps) {
  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-foreground">Level Progress</h3>
          </div>
          <p className="text-foreground-muted text-sm">
            You need <strong className="text-foreground">{xpToNextLevel} XP</strong> to reach Level {currentLevel + 1}
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-foreground-subtle mb-1">Current Level</div>
          <div className="text-3xl font-black text-foreground">{currentLevel}</div>
        </div>
      </div>

      <div className="relative z-10">
        <div className="flex justify-between text-sm font-medium mb-2">
          <span className="text-primary">{progressPercentage}% Completed</span>
          <span className="text-foreground-subtle">Level {currentLevel + 1}</span>
        </div>
        
        {/* Progress Bar Track */}
        <div className="h-4 w-full bg-surface-elevated rounded-full overflow-hidden border border-border-subtle relative">
          {/* Progress Bar Fill */}
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-primary relative"
          >
            {/* Shimmer effect inside the bar */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
