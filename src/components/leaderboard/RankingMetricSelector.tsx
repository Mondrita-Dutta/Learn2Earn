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
                ? "bg-primary/10 text-primary border-primary/20" 
                : "bg-surface text-foreground-muted border-border-subtle hover:bg-surface-elevated hover:text-foreground"}
              border
            `}
          >
            <Icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-foreground-muted"}`} />
            {metric.label}
          </button>
        )
      })}
    </div>
  )
}
