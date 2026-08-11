import { motion } from "framer-motion"
import { Sparkles, TrendingUp, ChevronRight } from "lucide-react"
import type { XPResult } from "@/lib/mock-results"

interface XpEarnedCardProps {
  xp: XPResult
}

export function XpEarnedCard({ xp }: XpEarnedCardProps) {
  const progressPercent = Math.min(100, Math.round((xp.newXp / xp.xpForNextLevel) * 100))
  const xpNeeded = xp.xpForNextLevel - xp.newXp

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-card border border-border-subtle rounded-3xl p-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full pointer-events-none" />
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-foreground font-bold tracking-tight">Experience</h3>
            <span className="text-sm text-foreground-muted">Level Progression</span>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-bold">+{xp.earnedXp} XP</span>
        </div>
      </div>

      {xp.didLevelUp && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/20 rounded-xl p-4 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay pointer-events-none" />
          <span className="text-primary font-bold block mb-1">🎉 Level Up!</span>
          <span className="text-foreground text-sm">You are now Level {xp.currentLevel}</span>
        </motion.div>
      )}

      <div className="space-y-3 relative z-10">
        <div className="flex items-center justify-between text-sm font-medium">
          <span className="text-foreground">Level {xp.currentLevel}</span>
          <div className="flex items-center gap-1 text-foreground-muted">
            <span>{xp.newXp.toLocaleString()}</span>
            <span>/</span>
            <span>{xp.xpForNextLevel.toLocaleString()}</span>
            <ChevronRight className="w-3 h-3 mx-1 text-zinc-600" />
            <span className="text-foreground">Level {xp.nextLevel}</span>
          </div>
        </div>
        
        <div className="w-full h-3 bg-surface rounded-full overflow-hidden relative">
          {/* Previous Progress */}
          <div 
            className="absolute top-0 left-0 h-full bg-surface-elevated"
            style={{ width: `${Math.min(100, (xp.previousXp / xp.xpForNextLevel) * 100)}%` }}
          />
          {/* New Progress */}
          <motion.div 
            className="absolute top-0 left-0 h-full bg-primary"
            initial={{ width: `${Math.min(100, (xp.previousXp / xp.xpForNextLevel) * 100)}%` }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          />
        </div>
        
        <div className="text-right">
          <span className="text-xs text-foreground-subtle">{xpNeeded.toLocaleString()} XP until Level {xp.nextLevel}</span>
        </div>
      </div>
    </motion.div>
  )
}
