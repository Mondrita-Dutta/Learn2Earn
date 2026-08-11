import type { ReactNode } from "react"
import { motion } from "framer-motion"

interface StatCardProps {
  title: string
  value: string
  icon: ReactNode
  trend?: string
  trendUp?: boolean
}

export function StatCard({ title, value, icon, trend, trendUp = true }: StatCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-card border border-border-subtle rounded-2xl p-5 hover:bg-surface transition-colors cursor-default"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-surface rounded-xl border border-border-subtle text-foreground-muted">
          {icon}
        </div>
        {trend && (
          <div className={`text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
            {trend}
          </div>
        )}
      </div>
      <div>
        <div className="text-sm font-medium text-foreground-muted mb-1">{title}</div>
        <div className="text-2xl font-bold text-foreground tracking-tight">{value}</div>
      </div>
    </motion.div>
  )
}
