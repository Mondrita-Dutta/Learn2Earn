import { useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { LeaderboardUser, LeaderboardMetric } from "@/lib/mock-leaderboard"

interface LeaderboardTableProps {
  users: LeaderboardUser[]
  metric: LeaderboardMetric
}

export function LeaderboardTable({ users, metric }: LeaderboardTableProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  
  if (users.length === 0) return null

  const displayLimit = 7 // Shows ranks 4-10 (7 items)
  const displayedUsers = isExpanded ? users : users.slice(0, displayLimit)
  const hasMore = users.length > displayLimit

  const getMovementDisplay = (user: LeaderboardUser) => {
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

  // Desktop Table View
  const DesktopView = () => (
    <div className="hidden md:block w-full overflow-hidden rounded-2xl border border-border-subtle bg-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface text-foreground-muted">
          <tr>
            <th className="px-6 py-4 font-medium w-24">Rank</th>
            <th className="px-6 py-4 font-medium">User</th>
            <th className={`px-6 py-4 font-medium text-right ${metric === 'XP' ? 'text-primary' : ''}`}>XP</th>
            <th className={`px-6 py-4 font-medium text-right ${metric === 'Accuracy' ? 'text-primary' : ''}`}>Accuracy</th>
            <th className={`px-6 py-4 font-medium text-right ${metric === 'XLM' ? 'text-primary' : ''}`}>XLM Earned</th>
            <th className={`px-6 py-4 font-medium text-right ${metric === 'Challenges' ? 'text-primary' : ''}`}>Challenges</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {displayedUsers.map((user, index) => (
            <motion.tr 
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="hover:bg-white/[0.02] transition-colors group"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="text-foreground-subtle font-medium w-6 text-right">#{user.rank}</span>
                  {getMovementDisplay(user)}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-surface-elevated" />
                  <div>
                    <div className="font-medium text-foreground group-hover:text-foreground transition-colors">{user.name}</div>
                    <div className="text-xs text-foreground-subtle">{user.username}</div>
                  </div>
                </div>
              </td>
              <td className={`px-6 py-4 text-right font-medium ${metric === 'XP' ? 'text-foreground' : 'text-foreground-muted'}`}>
                {user.xp.toLocaleString()}
              </td>
              <td className={`px-6 py-4 text-right font-medium ${metric === 'Accuracy' ? 'text-foreground' : 'text-foreground-muted'}`}>
                {user.accuracy}%
              </td>
              <td className={`px-6 py-4 text-right font-medium ${metric === 'XLM' ? 'text-success' : 'text-foreground-muted'}`}>
                {user.xlmEarned} XLM
              </td>
              <td className={`px-6 py-4 text-right font-medium ${metric === 'Challenges' ? 'text-foreground' : 'text-foreground-muted'}`}>
                {user.challengesCompleted}
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Mobile Card View
  const MobileView = () => (
    <div className="flex flex-col gap-3 md:hidden w-full">
      {displayedUsers.map((user, index) => (
        <motion.div
          key={user.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="bg-card border border-border-subtle rounded-2xl p-4 flex items-center gap-4"
        >
          <div className="flex flex-col items-center justify-center min-w-[32px]">
            <span className="text-foreground-muted font-bold text-sm mb-1">#{user.rank}</span>
            {getMovementDisplay(user)}
          </div>
          
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full bg-surface-elevated shrink-0" />
          
          <div className="flex-1 min-w-0">
            <div className="font-medium text-foreground truncate">{user.name}</div>
            <div className="text-xs text-foreground-subtle truncate">{user.username}</div>
          </div>
          
          <div className="text-right shrink-0">
            {metric === "XP" && <div className="font-bold text-primary">{user.xp.toLocaleString()} <span className="text-xs">XP</span></div>}
            {metric === "Accuracy" && <div className="font-bold text-primary">{user.accuracy}%</div>}
            {metric === "XLM" && <div className="font-bold text-success">{user.xlmEarned} <span className="text-xs">XLM</span></div>}
            {metric === "Challenges" && <div className="font-bold text-primary">{user.challengesCompleted} <span className="text-xs">Qs</span></div>}
            
            {/* Show a secondary metric as context depending on primary */}
            {metric !== "XP" && <div className="text-xs text-foreground-subtle">{user.xp.toLocaleString()} XP</div>}
            {metric === "XP" && <div className="text-xs text-foreground-subtle">{user.accuracy}% Acc</div>}
          </div>
        </motion.div>
      ))}
    </div>
  )

  return (
    <div className="w-full flex flex-col items-center">
      <DesktopView />
      <MobileView />
      
      {hasMore && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-6 px-6 py-2.5 rounded-xl bg-surface hover:bg-surface-elevated text-foreground-muted font-medium transition-colors text-sm"
        >
          {isExpanded ? "Show Less" : "See More"}
        </button>
      )}
    </div>
  )
}
