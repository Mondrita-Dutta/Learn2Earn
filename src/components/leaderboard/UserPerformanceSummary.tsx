import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Minus, Flame, Target, Trophy, Coins, Swords } from "lucide-react"
import type { UserPerformanceSummary as SummaryType } from "@/lib/mock-leaderboard"

interface UserPerformanceSummaryProps {
  summary: SummaryType
}

export function UserPerformanceSummary({ summary }: UserPerformanceSummaryProps) {
  return (
    <div className="bg-card border border-white/5 rounded-3xl p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full pointer-events-none" />
      
      <h3 className="text-lg font-bold text-white mb-6 flex items-center justify-between relative z-10">
        Your Ranking
        <span className="text-xs font-medium px-2 py-1 bg-white/5 text-zinc-400 rounded-lg">Updated recently</span>
      </h3>

      <div className="grid grid-cols-2 gap-4 relative z-10 mb-6">
        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium mb-2">
            <Trophy className="w-4 h-4 text-primary" />
            Rank
          </div>
          <div className="text-2xl font-bold text-white mb-1">#{summary.currentRank}</div>
          <div className="flex items-center gap-1 text-xs font-medium">
            {summary.rankMovement === "up" && (
              <span className="text-success flex items-center"><TrendingUp className="w-3 h-3 mr-0.5" /> {summary.rankChangePositions}</span>
            )}
            {summary.rankMovement === "down" && (
              <span className="text-danger flex items-center"><TrendingDown className="w-3 h-3 mr-0.5" /> {summary.rankChangePositions}</span>
            )}
            {summary.rankMovement === "none" && (
              <span className="text-zinc-500 flex items-center"><Minus className="w-3 h-3 mr-0.5" /> No change</span>
            )}
          </div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium mb-2">
            <Trophy className="w-4 h-4 text-warning" />
            XP
          </div>
          <div className="text-2xl font-bold text-white">{summary.xp.toLocaleString()}</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium mb-2">
            <Target className="w-4 h-4 text-info" />
            Accuracy
          </div>
          <div className="text-2xl font-bold text-white">{summary.accuracy}%</div>
        </div>

        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
          <div className="flex items-center gap-2 text-zinc-400 text-xs font-medium mb-2">
            <Flame className="w-4 h-4 text-orange-500" />
            Streak
          </div>
          <div className="text-2xl font-bold text-white">{summary.currentStreakDays} <span className="text-sm font-medium text-zinc-500">days</span></div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 relative z-10">
        <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
          <span className="text-sm text-zinc-400 flex items-center gap-2"><Swords className="w-4 h-4" /> Challenges</span>
          <span className="font-semibold text-white">{summary.challengesCompleted}</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
          <span className="text-sm text-zinc-400 flex items-center gap-2"><Coins className="w-4 h-4" /> XLM Earned</span>
          <span className="font-semibold text-success">{summary.xlmEarned}</span>
        </div>
        <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
          <span className="text-sm text-zinc-400">Best Topic</span>
          <span className="font-semibold text-white truncate max-w-[100px]">{summary.bestTopic}</span>
        </div>
      </div>
    </div>
  )
}
