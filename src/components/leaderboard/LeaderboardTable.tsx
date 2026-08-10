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
    <div className="hidden md:block w-full overflow-hidden rounded-2xl border border-white/5 bg-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-white/5 text-zinc-400">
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
                  <span className="text-zinc-500 font-medium w-6 text-right">#{user.rank}</span>
                  {getMovementDisplay(user)}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-zinc-800" />
                  <div>
                    <div className="font-medium text-zinc-200 group-hover:text-white transition-colors">{user.name}</div>
                    <div className="text-xs text-zinc-500">{user.username}</div>
                  </div>
                </div>
              </td>
              <td className={`px-6 py-4 text-right font-medium ${metric === 'XP' ? 'text-white' : 'text-zinc-400'}`}>
                {user.xp.toLocaleString()}
              </td>
              <td className={`px-6 py-4 text-right font-medium ${metric === 'Accuracy' ? 'text-white' : 'text-zinc-400'}`}>
                {user.accuracy}%
              </td>
              <td className={`px-6 py-4 text-right font-medium ${metric === 'XLM' ? 'text-success' : 'text-zinc-400'}`}>
                {user.xlmEarned} XLM
              </td>
              <td className={`px-6 py-4 text-right font-medium ${metric === 'Challenges' ? 'text-white' : 'text-zinc-400'}`}>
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
          className="bg-card border border-white/5 rounded-2xl p-4 flex items-center gap-4"
        >
          <div className="flex flex-col items-center justify-center min-w-[32px]">
            <span className="text-zinc-400 font-bold text-sm mb-1">#{user.rank}</span>
            {getMovementDisplay(user)}
          </div>
          
          <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full bg-zinc-800 shrink-0" />
          
          <div className="flex-1 min-w-0">
            <div className="font-medium text-white truncate">{user.name}</div>
            <div className="text-xs text-zinc-500 truncate">{user.username}</div>
          </div>
          
          <div className="text-right shrink-0">
            {metric === "XP" && <div className="font-bold text-primary">{user.xp.toLocaleString()} <span className="text-xs">XP</span></div>}
            {metric === "Accuracy" && <div className="font-bold text-primary">{user.accuracy}%</div>}
            {metric === "XLM" && <div className="font-bold text-success">{user.xlmEarned} <span className="text-xs">XLM</span></div>}
            {metric === "Challenges" && <div className="font-bold text-primary">{user.challengesCompleted} <span className="text-xs">Qs</span></div>}
            
            {/* Show a secondary metric as context depending on primary */}
            {metric !== "XP" && <div className="text-xs text-zinc-500">{user.xp.toLocaleString()} XP</div>}
            {metric === "XP" && <div className="text-xs text-zinc-500">{user.accuracy}% Acc</div>}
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
          className="mt-6 px-6 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 font-medium transition-colors text-sm"
        >
          {isExpanded ? "Show Less" : "See More"}
        </button>
      )}
    </div>
  )
}
