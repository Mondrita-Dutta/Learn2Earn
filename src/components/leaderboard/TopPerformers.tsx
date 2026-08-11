import { motion } from "framer-motion"
import { Trophy, Target, Zap, TrendingUp, Coins } from "lucide-react"
import type { LeaderboardUser } from "@/lib/mock-leaderboard"

interface TopPerformersProps {
  users: LeaderboardUser[]
}

export function TopPerformers({ users }: TopPerformersProps) {
  if (users.length < 5) return null

  // Mock finding best performers based on sorting the whole list.
  // We'll simulate this by just taking top people in each category.
  const highestXP = [...users].sort((a, b) => b.xp - a.xp)[0]
  const bestAccuracy = [...users].sort((a, b) => b.accuracy - a.accuracy)[0]
  const topEarner = [...users].sort((a, b) => b.xlmEarned - a.xlmEarned)[0]
  const mostChallenges = [...users].sort((a, b) => b.challengesCompleted - a.challengesCompleted)[0]
  const fastestClimber = [...users].sort((a, b) => b.rankChangePositions - a.rankChangePositions)[0]

  const cards = [
    { title: "Highest XP", user: highestXP, value: `${highestXP.xp.toLocaleString()} XP`, icon: Trophy, color: "text-primary", bg: "bg-primary/10" },
    { title: "Best Accuracy", user: bestAccuracy, value: `${bestAccuracy.accuracy}%`, icon: Target, color: "text-info", bg: "bg-info/10" },
    { title: "Top Earner", user: topEarner, value: `${topEarner.xlmEarned} XLM`, icon: Coins, color: "text-success", bg: "bg-success/10" },
    { title: "Most Dedicated", user: mostChallenges, value: `${mostChallenges.challengesCompleted} Qs`, icon: Zap, color: "text-warning", bg: "bg-warning/10" },
    { title: "Fastest Climber", user: fastestClimber, value: `+${fastestClimber.rankChangePositions} ranks`, icon: TrendingUp, color: "text-success", bg: "bg-success/10" },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-foreground mb-2">Hall of Fame</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
        {cards.map((card, idx) => {
          const Icon = card.icon
          return (
            <motion.div 
              key={card.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className="bg-card border border-border-subtle rounded-2xl p-4 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-8 h-8 rounded-xl ${card.bg} flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${card.color}`} />
                </div>
              </div>
              <div className="text-xs text-foreground-muted font-medium mb-1">{card.title}</div>
              <div className="text-foreground font-bold text-sm mb-3">{card.value}</div>
              
              <div className="flex items-center gap-2 mt-auto pt-3 border-t border-border-subtle">
                <img src={card.user.avatar} alt={card.user.name} className="w-5 h-5 rounded-full bg-surface-elevated" />
                <span className="text-xs text-foreground-muted truncate">{card.user.name.split(' ')[0]}</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
