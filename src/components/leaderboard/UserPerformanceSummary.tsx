import { TrendingUp, TrendingDown, Minus, Flame, Target, Trophy, Coins, Swords } from "lucide-react"
import type { UserPerformanceSummary as SummaryType } from "@/lib/mock-leaderboard"

interface UserPerformanceSummaryProps {
  summary: SummaryType
}

export function UserPerformanceSummary({ summary }: UserPerformanceSummaryProps) {
  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full pointer-events-none" />
      
      <h3 className="text-lg font-bold text-foreground mb-6 flex items-center justify-between relative z-10">
        Your Ranking
        <span className="text-xs font-medium px-2 py-1 bg-surface text-foreground-muted rounded-lg">Updated recently</span>
      </h3>

      <div className="grid grid-cols-2 gap-4 relative z-10 mb-6">
        <div className="p-4 bg-surface rounded-2xl border border-border-subtle">
          <div className="flex items-center gap-2 text-foreground-muted text-xs font-medium mb-2">
            <Trophy className="w-4 h-4 text-primary" />
            Rank
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">#{summary.currentRank}</div>
          <div className="flex items-center gap-1 text-xs font-medium">
            {summary.rankMovement === "up" && (
              <span className="text-success flex items-center"><TrendingUp className="w-3 h-3 mr-0.5" /> {summary.rankChangePositions}</span>
            )}
            {summary.rankMovement === "down" && (
              <span className="text-danger flex items-center"><TrendingDown className="w-3 h-3 mr-0.5" /> {summary.rankChangePositions}</span>
            )}
            {summary.rankMovement === "none" && (
              <span className="text-foreground-subtle flex items-center"><Minus className="w-3 h-3 mr-0.5" /> No change</span>
            )}
          </div>
        </div>

        <div className="p-4 bg-surface rounded-2xl border border-border-subtle">
          <div className="flex items-center gap-2 text-foreground-muted text-xs font-medium mb-2">
            <Trophy className="w-4 h-4 text-warning" />
            XP
          </div>
          <div className="text-2xl font-bold text-foreground">{summary.xp.toLocaleString()}</div>
        </div>

        <div className="p-4 bg-surface rounded-2xl border border-border-subtle">
          <div className="flex items-center gap-2 text-foreground-muted text-xs font-medium mb-2">
            <Target className="w-4 h-4 text-info" />
            Accuracy
          </div>
          <div className="text-2xl font-bold text-foreground">{summary.accuracy}%</div>
        </div>

        <div className="p-4 bg-surface rounded-2xl border border-border-subtle">
          <div className="flex items-center gap-2 text-foreground-muted text-xs font-medium mb-2">
            <Flame className="w-4 h-4 text-orange-500" />
            Streak
          </div>
          <div className="text-2xl font-bold text-foreground">{summary.currentStreakDays} <span className="text-sm font-medium text-foreground-subtle">days</span></div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 relative z-10">
        <div className="flex items-center justify-between p-3 bg-surface rounded-xl border border-border-subtle">
          <span className="text-sm text-foreground-muted flex items-center gap-2"><Swords className="w-4 h-4" /> Challenges</span>
          <span className="font-semibold text-foreground">{summary.challengesCompleted}</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-surface rounded-xl border border-border-subtle">
          <span className="text-sm text-foreground-muted flex items-center gap-2"><Coins className="w-4 h-4" /> XLM Earned</span>
          <span className="font-semibold text-success">{summary.xlmEarned}</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-surface rounded-xl border border-border-subtle">
          <span className="text-sm text-foreground-muted">Best Topic</span>
          <span className="font-semibold text-foreground truncate max-w-[100px]">{summary.bestTopic}</span>
        </div>
      </div>
    </div>
  )
}
