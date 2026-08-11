import type { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-8 md:p-12 text-center bg-card border border-border-subtle rounded-3xl"
    >
      <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center mb-5">
        <Icon className="w-8 h-8 text-foreground-subtle" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
      <p className="text-foreground-muted mb-6 max-w-sm">
        {description}
      </p>
      {actionLabel && onAction && (
        <button 
          onClick={onAction}
          className="px-6 py-2.5 bg-surface hover:bg-surface-elevated text-foreground rounded-xl font-medium transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  )
}
