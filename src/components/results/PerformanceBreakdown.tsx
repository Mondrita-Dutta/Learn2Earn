import { motion } from "framer-motion"
import { BarChart3, Clock, Zap, Hourglass } from "lucide-react"
import type { PerformanceStats } from "@/lib/mock-results"

interface PerformanceBreakdownProps {
  stats: PerformanceStats
}

export function PerformanceBreakdown({ stats }: PerformanceBreakdownProps) {
  
  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    if (minutes > 0) return `${minutes}m ${seconds}s`
    return `${seconds}s`
  }

  const items = [
    {
      label: "Average Time / Question",
      value: formatTime(stats.averageTimeMs),
      icon: <Clock className="w-4 h-4 text-primary" />,
      color: "text-primary"
    },
    {
      label: "Fastest Answer",
      value: formatTime(stats.fastestAnswerMs),
      icon: <Zap className="w-4 h-4 text-success" />,
      color: "text-success"
    },
    {
      label: "Slowest Answer",
      value: formatTime(stats.slowestAnswerMs),
      icon: <Hourglass className="w-4 h-4 text-warning" />,
      color: "text-warning"
    }
  ]

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-card border border-border-subtle rounded-3xl p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center border border-border-strong">
          <BarChart3 className="w-5 h-5 text-foreground-muted" />
        </div>
        <div>
          <h3 className="text-foreground font-bold tracking-tight">Time Breakdown</h3>
          <span className="text-sm text-foreground-muted">Pacing analysis</span>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-surface border border-border-subtle rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
                {item.icon}
              </div>
              <span className="text-sm font-medium text-foreground-muted">{item.label}</span>
            </div>
            <span className={`font-bold ${item.color}`}>{item.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
