import { AlertTriangle } from "lucide-react"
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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center p-8 md:p-12 text-center bg-danger/5 border border-danger/20 rounded-3xl"
    >
      <div className="w-16 h-16 rounded-2xl bg-danger/10 flex items-center justify-center mb-5">
        <AlertTriangle className="w-8 h-8 text-danger" />
      </div>
      <h3 className="text-xl font-bold text-danger mb-2">{title}</h3>
      <p className="text-danger/70 mb-6 max-w-sm">
        {message}
      </p>
      <div className="flex items-center gap-3">
        {onRetry && (
          <button 
            onClick={onRetry}
            className="px-6 py-2.5 bg-danger hover:bg-danger/90 text-white rounded-xl font-medium transition-colors"
          >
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
