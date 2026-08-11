import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, X } from "lucide-react"

interface SubmitModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: () => void
  answeredCount: number
  totalCount: number
}

export function SubmitModal({ isOpen, onClose, onSubmit, answeredCount, totalCount }: SubmitModalProps) {
  const skippedCount = totalCount - answeredCount
  const estimatedAccuracy = answeredCount > 0 ? "85%" : "0%"
  const potentialReward = answeredCount > 0 ? "~12.5 XLM" : "0 XLM"

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/90 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-card border border-border-strong rounded-3xl p-6 sm:p-8 w-full max-w-lg relative z-10 shadow-2xl"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-success/10 blur-[80px] rounded-full pointer-events-none" />

            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-surface hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-xl font-bold text-foreground mb-2">Submit Challenge?</h2>
            <p className="text-foreground-muted text-sm mb-8">
              Are you sure you want to submit your answers? You cannot change them once submitted.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="p-4 bg-surface border border-border-subtle rounded-2xl">
                <div className="text-xs text-foreground-subtle mb-1">Answered</div>
                <div className="text-xl font-bold text-foreground">{answeredCount}</div>
              </div>
              <div className="p-4 bg-surface border border-border-subtle rounded-2xl">
                <div className="text-xs text-foreground-subtle mb-1">Skipped</div>
                <div className="text-xl font-bold text-warning">{skippedCount}</div>
              </div>
              <div className="p-4 bg-surface border border-border-subtle rounded-2xl">
                <div className="text-xs text-foreground-subtle mb-1">Est. Accuracy</div>
                <div className="text-xl font-bold text-primary">{estimatedAccuracy}</div>
              </div>
              <div className="p-4 bg-success/10 border border-success/20 rounded-2xl">
                <div className="text-xs text-success/80 mb-1">Potential Reward</div>
                <div className="text-xl font-bold text-success">{potentialReward}</div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={onClose}
                className="flex-1 py-4 rounded-xl font-semibold text-foreground bg-surface hover:bg-surface-elevated transition-colors border border-border-strong"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  onClose()
                  onSubmit()
                }}
                className="flex-[2] py-4 rounded-xl font-semibold text-foreground bg-success hover:bg-success/90 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,197,94,0.3)]"
              >
                Submit Challenge
                <CheckCircle2 className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
