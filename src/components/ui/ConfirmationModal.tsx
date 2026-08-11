import { motion, AnimatePresence } from "framer-motion"
import { X, AlertTriangle } from "lucide-react"

export interface ConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  isDanger?: boolean
}

export function ConfirmationModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isDanger = true
}: ConfirmationModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-card border border-border-strong rounded-3xl p-6 md:p-8 w-full max-w-lg relative z-10 shadow-2xl overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-surface hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className={`flex items-center gap-3 mb-6 ${isDanger ? 'text-danger' : 'text-primary'}`}>
              <AlertTriangle className="w-6 h-6" />
              <h2 className="text-xl font-bold text-foreground">{title}</h2>
            </div>

            <p className="text-foreground-muted mb-8 leading-relaxed">
              {description}
            </p>

            <div className="flex gap-4">
              <button 
                onClick={onClose}
                className="flex-1 py-3 rounded-xl font-semibold text-foreground bg-surface hover:bg-surface-elevated transition-colors border border-border-strong"
              >
                {cancelText}
              </button>
              <button 
                onClick={onConfirm}
                className={`flex-1 py-3 rounded-xl font-semibold text-white transition-all shadow-[0_0_20px_rgba(0,0,0,0.1)] ${isDanger ? 'bg-danger hover:bg-danger/90' : 'bg-primary hover:bg-primary/90'}`}
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
