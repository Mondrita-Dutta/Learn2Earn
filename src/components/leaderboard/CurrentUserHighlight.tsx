import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { LeaderboardUser, LeaderboardMetric } from "@/lib/mock-leaderboard"

interface CurrentUserHighlightProps {
  user: LeaderboardUser
  metric: LeaderboardMetric
}

export function CurrentUserHighlight({ user, metric }: CurrentUserHighlightProps) {
  const getMovementDisplay = () => {
    if (user.rankMovement === "up") {
      return (
        <div className="flex items-center gap-1 text-success text-xs font-medium">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>{user.rankChangePositions}</span>
        </div>
      )
    }
    if (user.rankMovement === "down") {
      return (
        <div className="flex items-center gap-1 text-danger text-xs font-medium">
          <TrendingDown className="w-3.5 h-3.5" />
          <span>{user.rankChangePositions}</span>
        </div>
      )
    }
    return (
      <div className="flex items-center gap-1 text-zinc-600 text-xs font-medium">
        <Minus className="w-3.5 h-3.5" />
      </div>
    )
  }

  return (
    <div className="sticky bottom-6 mt-8 z-30">
      <div className="relative">
        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-2xl pointer-events-none" />
        
        <div className="relative bg-surface border border-primary/50 rounded-2xl p-4 flex items-center gap-4 shadow-2xl shadow-primary/10">
          <div className="absolute -top-3 left-6 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
            You
          </div>
          
          <div className="flex flex-col items-center justify-center min-w-[32px] md:min-w-[48px]">
            <span className="text-foreground font-bold text-sm md:text-lg mb-1">#{user.rank}</span>
            {getMovementDisplay()}
          </div>
          
          <img src={user.avatar} alt={user.name} className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-surface-elevated shrink-0 border border-border-strong" />
          
          <div className="flex-1 min-w-0">
            <div className="font-bold text-foreground truncate">{user.name}</div>
            <div className="text-xs md:text-sm text-foreground-muted truncate">{user.username}</div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-8 overflow-x-auto scrollbar-hide pr-2">
            <div className="flex flex-col items-end">
              <div className="text-xs text-foreground-subtle mb-0.5">XP</div>
              <div className={`font-bold ${metric === 'XP' ? 'text-primary' : 'text-foreground'}`}>{user.xp.toLocaleString()}</div>
            </div>
            <div className="flex flex-col items-end">
              <div className="text-xs text-foreground-subtle mb-0.5">Accuracy</div>
              <div className={`font-bold ${metric === 'Accuracy' ? 'text-primary' : 'text-foreground'}`}>{user.accuracy}%</div>
            </div>
            <div className="flex flex-col items-end hidden sm:flex">
              <div className="text-xs text-foreground-subtle mb-0.5">XLM</div>
              <div className={`font-bold ${metric === 'XLM' ? 'text-success' : 'text-foreground'}`}>{user.xlmEarned}</div>
            </div>
            <div className="flex flex-col items-end hidden md:flex">
              <div className="text-xs text-foreground-subtle mb-0.5">Challenges</div>
              <div className={`font-bold ${metric === 'Challenges' ? 'text-primary' : 'text-foreground'}`}>{user.challengesCompleted}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
