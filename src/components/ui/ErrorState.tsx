import { AlertTriangle, RefreshCcw } from "lucide-react"
import { motion } from "framer-motion"

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
  secondaryLabel?: string
  onSecondaryAction?: () => void
}

export function ErrorState({ 
  title = "Something went wrong", 
  message = "We couldn't load this data right now. Please try again later.",
  onRetry,
  secondaryLabel,
  onSecondaryAction
}: ErrorStateProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center p-8 md:p-12 text-center bg-card border border-danger/20 rounded-3xl shadow-sm"
    >
      <div className="w-16 h-16 rounded-2xl bg-danger/10 flex items-center justify-center mb-5 text-danger">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2 tracking-tight">{title}</h3>
      <p className="text-foreground-muted mb-6 max-w-sm leading-relaxed">
        {message}
      </p>
      <div className="flex items-center gap-3">
        {onRetry && (
          <button 
            onClick={onRetry}
            className="flex items-center gap-2 px-6 py-2.5 bg-surface hover:bg-surface-elevated text-foreground rounded-xl font-semibold transition-colors border border-border-subtle shadow-sm group"
          >
            <RefreshCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            Try Again
          </button>
        )}
        {secondaryLabel && onSecondaryAction && (
          <button 
            onClick={onSecondaryAction}
            className="px-6 py-2.5 bg-danger/10 hover:bg-danger/20 text-danger rounded-xl font-medium transition-colors"
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </motion.div>
  )
}
