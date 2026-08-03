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
      className="bg-card border border-white/5 rounded-2xl p-5 hover:bg-white/5 transition-colors cursor-default"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 text-zinc-400">
          {icon}
        </div>
        {trend && (
          <div className={`text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'}`}>
            {trend}
          </div>
        )}
      </div>
      <div>
        <div className="text-sm font-medium text-zinc-400 mb-1">{title}</div>
        <div className="text-2xl font-bold text-white tracking-tight">{value}</div>
      </div>
    </motion.div>
  )
}
