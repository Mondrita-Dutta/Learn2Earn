import { motion, AnimatePresence } from "framer-motion"
import { Play, LogOut, PauseCircle } from "lucide-react"
import { useNavigate } from "react-router-dom"

interface PauseModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PauseModal({ isOpen, onClose }: PauseModalProps) {
  const navigate = useNavigate()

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
            className="bg-card border border-border-strong rounded-3xl p-8 w-full max-w-sm relative z-10 shadow-2xl flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-6">
              <PauseCircle className="w-8 h-8 text-foreground-muted" />
            </div>

            <h2 className="text-xl font-bold text-foreground mb-2">Challenge Paused</h2>
            <p className="text-foreground-muted text-sm mb-8">
              Your timer is paused. Take a breath, you can resume when you're ready.
            </p>

            <div className="flex flex-col w-full gap-3">
              <button 
                onClick={onClose}
                className="w-full py-4 rounded-xl font-semibold text-white bg-primary hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(109,93,246,0.3)]"
              >
                <Play className="w-4 h-4" />
                Resume Challenge
              </button>
              
              <button 
                onClick={() => {
                  sessionStorage.removeItem('quizState')
                  sessionStorage.removeItem('quizFlowState')
                  sessionStorage.removeItem('quizQuestions')
                  navigate('/dashboard/challenges')
                }}
                className="w-full py-4 rounded-xl font-semibold text-danger bg-danger/10 hover:bg-danger/20 transition-colors flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Quit Challenge
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
