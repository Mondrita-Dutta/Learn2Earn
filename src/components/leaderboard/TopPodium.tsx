import { motion } from "framer-motion"
import { Crown, Medal, Award, TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { LeaderboardUser, LeaderboardMetric } from "@/lib/mock-leaderboard"

interface TopPodiumProps {
  topUsers: LeaderboardUser[]
  metric: LeaderboardMetric
}

export function TopPodium({ topUsers, metric }: TopPodiumProps) {
  if (topUsers.length < 3) return null

  // Reorder to put #2, #1, #3 for visual podium layout
  const podiumUsers = [topUsers[1], topUsers[0], topUsers[2]]

  const getMetricValue = (user: LeaderboardUser) => {
    switch (metric) {
      case "XP": return `${user.xp.toLocaleString()} XP`
      case "Accuracy": return `${user.accuracy}%`
      case "XLM": return `${user.xlmEarned} XLM`
      case "Challenges": return `${user.challengesCompleted} Challenges`
      default: return ""
    }
  }

  const getMovementIcon = (user: LeaderboardUser) => {
    if (user.rankMovement === "up") return <TrendingUp className="w-3 h-3 text-success" />
    if (user.rankMovement === "down") return <TrendingDown className="w-3 h-3 text-danger" />
    return <Minus className="w-3 h-3 text-foreground-subtle" />
  }

  return (
    <div className="flex items-end justify-center gap-2 sm:gap-6 pt-12 pb-6 px-4">
      {podiumUsers.map((user, index) => {
        if (!user) return null
        const isFirst = index === 1 // Because array is [2nd, 1st, 3rd]
        const position = isFirst ? 1 : index === 0 ? 2 : 3
        
        const colors = {
          1: "from-yellow-400 to-yellow-600",
          2: "from-zinc-300 to-zinc-500",
          3: "from-amber-600 to-amber-800"
        }
        
        const glowColors = {
          1: "rgba(250, 204, 21, 0.2)",
          2: "rgba(212, 212, 216, 0.15)",
          3: "rgba(180, 83, 9, 0.15)"
        }

        const heights = {
          1: "h-48 sm:h-56",
          2: "h-40 sm:h-48",
          3: "h-36 sm:h-44"
        }

        const avatarSizes = {
          1: "w-20 h-20 sm:w-24 sm:h-24",
          2: "w-16 h-16 sm:w-20 sm:h-20",
          3: "w-14 h-14 sm:w-16 sm:h-16"
        }

        return (
          <motion.div 
            key={user.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: index * 0.1 }}
            className={`flex flex-col items-center relative w-28 sm:w-40 z-${isFirst ? '10' : '0'}`}
          >
            {/* Rank Icon */}
            <div className={`absolute -top-10 sm:-top-12 z-20 transition-transform ${isFirst ? 'scale-110' : ''}`}>
              {position === 1 && <Crown className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />}
              {position === 2 && <Medal className="w-8 h-8 sm:w-10 sm:h-10 text-foreground-muted drop-shadow-[0_0_10px_rgba(212,212,216,0.3)]" />}
              {position === 3 && <Award className="w-7 h-7 sm:w-8 sm:h-8 text-amber-600 drop-shadow-[0_0_10px_rgba(180,83,9,0.3)]" />}
            </div>

            {/* Avatar */}
            <div className={`relative mb-4 z-10 p-1 rounded-full bg-gradient-to-br ${colors[position as 1|2|3]}`}>
              <div className={`${avatarSizes[position as 1|2|3]} rounded-full bg-card overflow-hidden p-1`}>
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-full bg-surface-elevated" />
              </div>
            </div>

            {/* Podium Base */}
            <div 
              className={`w-full ${heights[position as 1|2|3]} rounded-t-2xl relative flex flex-col items-center pt-4 sm:pt-6 px-2 text-center overflow-hidden border border-border-subtle border-b-0`}
              style={{
                background: `linear-gradient(to bottom, ${glowColors[position as 1|2|3]}, transparent)`
              }}
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay pointer-events-none" />
              
              <span className={`text-3xl font-black opacity-10 absolute bottom-2`}>#{position}</span>
              
              <div className="relative z-10">
                <div className="font-bold text-foreground text-xs sm:text-sm truncate w-full mb-1">
                  {user.name.split(" ")[0]}
                </div>
                <div className="text-[10px] sm:text-xs text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full inline-block mb-2">
                  {getMetricValue(user)}
                </div>
                
                <div className="flex items-center justify-center gap-1 text-[10px] text-foreground-muted">
                  {getMovementIcon(user)}
                  {user.rankMovement !== "none" && <span>{user.rankChangePositions}</span>}
                </div>
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
