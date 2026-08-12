import { motion } from "framer-motion"
import { Coins, TrendingUp, Trophy, Activity, ArrowUpRight, ArrowDownRight } from "lucide-react"
import type { RewardSummary } from "@/lib/mock-rewards"

interface RewardOverviewProps {
  summary: RewardSummary
}

export function RewardOverview({ summary }: RewardOverviewProps) {
  const cards = [
    { 
      label: "Net Earnings", 
      value: `${summary.netXlmEarned.toFixed(2)} XLM`, 
      icon: Coins, 
      color: "text-gold", 
      bg: "bg-gold/10",
      trend: "+12.5%",
      trendUp: true
    },
    { 
      label: "Total Entry Fees", 
      value: `${summary.totalEntryFees.toFixed(2)} XLM`, 
      icon: Activity, 
      color: "text-foreground-muted", 
      bg: "bg-surface-elevated",
      trend: "-2.4%",
      trendUp: false
    },
    { 
      label: "Highest Reward", 
      value: `${summary.highestSingleReward.toFixed(2)} XLM`, 
      icon: Trophy, 
      color: "text-yellow-500", 
      bg: "bg-yellow-500/10",
      trend: "Top 5%",
      trendUp: true
    },
    { 
      label: "Average Reward", 
      value: `${summary.averageReward.toFixed(2)} XLM`, 
      icon: TrendingUp, 
      color: "text-teal-400", 
      bg: "bg-teal-400/10",
      trend: "+1.2%",
      trendUp: true
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon
        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-card border border-border-subtle rounded-3xl p-6 hover:bg-white/[0.02] transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md ${card.trendUp ? 'bg-success/10 text-success' : 'bg-surface-elevated text-foreground-muted'}`}>
                {card.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {card.trend}
              </div>
            </div>
            <div>
              <div className="text-2xl font-black text-foreground mb-1">{card.value}</div>
              <div className="text-sm font-medium text-foreground-muted">{card.label}</div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
