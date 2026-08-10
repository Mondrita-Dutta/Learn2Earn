import { motion } from "framer-motion"
import { Trophy, Target, Coins, Swords } from "lucide-react"
import type { LeaderboardMetric } from "@/lib/mock-leaderboard"

interface RankingMetricSelectorProps {
  selected: LeaderboardMetric
  onChange: (metric: LeaderboardMetric) => void
}

export function RankingMetricSelector({ selected, onChange }: RankingMetricSelectorProps) {
  const metrics: { id: LeaderboardMetric; label: string; icon: any }[] = [
    { id: "XP", label: "XP", icon: Trophy },
    { id: "Accuracy", label: "Accuracy", icon: Target },
    { id: "XLM", label: "XLM Earned", icon: Coins },
    { id: "Challenges", label: "Challenges", icon: Swords }
  ]

  return (
    <div className="flex flex-wrap gap-2">
      {metrics.map((metric) => {
        const isActive = selected === metric.id
        const Icon = metric.icon
        
        return (
          <button
            key={metric.id}
            onClick={() => onChange(metric.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
              ${isActive 
                ? "bg-primary/20 text-primary border-primary/30" 
                : "bg-white/5 text-zinc-400 border-white/5 hover:bg-white/10 hover:text-zinc-200"}
              border
            `}
          >
            <Icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-zinc-400"}`} />
            {metric.label}
          </button>
        )
      })}
    </div>
  )
}
