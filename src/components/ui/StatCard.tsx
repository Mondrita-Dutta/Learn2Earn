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
      whileHover={{ y: -2 }}
      className="bg-card border border-border-subtle rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-surface rounded-2xl text-foreground-subtle group-hover:text-foreground transition-colors">
          {icon}
        </div>
        {trend && (
          <div className={`text-xs font-semibold px-2.5 py-1 rounded-full ${trendUp ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
            {trend}
          </div>
        )}
      </div>
      <div>
        <div className="text-sm font-semibold text-foreground-muted mb-1.5 uppercase tracking-wider">{title}</div>
        <div className="text-3xl font-bold text-foreground tracking-tight">{value}</div>
      </div>
    </motion.div>
  )
}
