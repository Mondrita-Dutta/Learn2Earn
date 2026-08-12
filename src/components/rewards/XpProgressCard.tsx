import { Trophy, ArrowUpCircle } from "lucide-react"
import type { ProfileStats } from "@/lib/mock-profile"

interface XpProgressCardProps {
  stats: ProfileStats
}

export function XpProgressCard({ stats }: XpProgressCardProps) {
  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8 relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-yellow-500" />
          </div>
          <div>
            <div className="text-sm font-bold text-foreground">Experience</div>
            <div className="text-xs text-foreground-muted">Keep learning to level up</div>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full bg-surface border border-border-strong text-xs font-bold text-foreground">
          Level {stats.currentLevelXpProgress >= 100 ? 13 : 12}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center relative z-10 space-y-8">
        <div>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl md:text-5xl font-black text-foreground">{stats.totalXp.toLocaleString()}</span>
            <span className="text-xl font-bold text-yellow-500">XP</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-foreground-muted">Level 12</span>
            <span className="text-foreground-muted">Level 13</span>
          </div>
          <div className="h-3 w-full bg-surface border border-border-strong rounded-full overflow-hidden">
            <div 
              className="h-full bg-yellow-500 rounded-full transition-all duration-1000 ease-out relative"
              style={{ width: `${stats.currentLevelXpProgress}%` }}
            >
              <div className="absolute inset-0 bg-white/20 w-full h-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }} />
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-foreground-subtle font-medium">
            <span className="flex items-center gap-1"><ArrowUpCircle className="w-3.5 h-3.5" /> {stats.xpToNextLevel} XP to next level</span>
            <span>{stats.currentLevelXpProgress}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
