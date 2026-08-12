import { motion } from "framer-motion"
import { Trophy, Target, Zap, Coins, Flame, Medal, Clock, Swords } from "lucide-react"
import type { ProfileStats } from "@/lib/mock-profile"

interface ProfileStatsGridProps {
  stats: ProfileStats
}

export function ProfileStatsGrid({ stats }: ProfileStatsGridProps) {
  const statCards = [
    { label: "Challenges", value: stats.challengesCompleted, icon: Swords, color: "text-teal-400", bg: "bg-teal-400/10" },
    { label: "Accuracy", value: `${stats.averageAccuracy}%`, icon: Target, color: "text-success", bg: "bg-success/10" },
    { label: "Total XP", value: stats.totalXp.toLocaleString(), icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { label: "XLM Earned", value: stats.totalXlmEarned.toLocaleString(), icon: Coins, color: "text-gold", bg: "bg-gold/10" },
    { label: "Current Streak", value: `${stats.currentStreak} Days`, icon: Flame, color: "text-foreground-muted", bg: "bg-surface-elevated" },
    { label: "Best Streak", value: `${stats.bestStreak} Days`, icon: Trophy, color: "text-foreground-muted", bg: "bg-surface-elevated" },
    { label: "Badges", value: stats.badgesEarned, icon: Medal, color: "text-teal-400", bg: "bg-teal-400/10" },
    { label: "Learning Time", value: `${stats.totalLearningTimeHours}h`, icon: Clock, color: "text-foreground-muted", bg: "bg-surface-elevated" },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {statCards.map((stat, idx) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-card border border-border-subtle rounded-3xl p-5 hover:bg-white/[0.02] transition-colors group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className="text-sm font-medium text-foreground-muted">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
          </motion.div>
        )
      })}
    </div>
  )
}
