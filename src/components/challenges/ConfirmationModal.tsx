import { motion, AnimatePresence } from "framer-motion"
import { X, Sparkles, ShieldCheck } from "lucide-react"
import { useNavigate } from "react-router-dom"
import type { Topic } from "@/lib/dummy-topics"
import type { Difficulty } from "./DifficultySelector"
import type { QuestionCount } from "./QuestionSelector"

interface ConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  topic: Topic
  difficulty: Difficulty
  questionCount: QuestionCount
  fee: number
  reward: number
}

export function ConfirmationModal({ 
  isOpen, 
  onClose, 
  topic, 
  difficulty, 
  questionCount,
  fee,
  reward
}: ConfirmationModalProps) {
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
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-card border border-border-strong rounded-3xl p-6 md:p-8 w-full max-w-lg relative z-10 shadow-2xl overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />

            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-surface hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 text-primary mb-6">
              <ShieldCheck className="w-6 h-6" />
              <h2 className="text-xl font-bold text-foreground">Confirm Challenge</h2>
            </div>

            <p className="text-foreground-muted text-sm mb-8">
              You are about to generate a unique, AI-powered quiz. The entry fee will be deducted from your connected wallet.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-center justify-between p-4 bg-surface border border-border-subtle rounded-2xl">
                <span className="text-sm text-foreground-muted">Topic</span>
                <span className="text-sm font-semibold text-foreground">{topic.name}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface border border-border-subtle rounded-2xl">
                <span className="text-sm text-foreground-muted">Difficulty</span>
                <span className={`text-sm font-semibold ${
                  difficulty === 'Easy' ? 'text-success' :
                  difficulty === 'Medium' ? 'text-warning' : 'text-danger'
                }`}>{difficulty}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface border border-border-subtle rounded-2xl">
                <span className="text-sm text-foreground-muted">Questions</span>
                <span className="text-sm font-semibold text-foreground">{questionCount} Qs</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-primary/10 border border-primary/20 rounded-2xl mb-8">
              <div>
                <div className="text-sm text-primary font-medium mb-1">Entry Fee</div>
                <div className="text-2xl font-bold text-foreground">{fee} XLM</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-success font-medium mb-1">Max Reward</div>
                <div className="text-2xl font-bold text-success">+{reward} XLM</div>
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
                className="flex-[2] flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white bg-primary hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)] hover:shadow-[0_0_30px_rgba(109,93,246,0.5)]"
                onClick={() => {
                  onClose()
                  const { icon, ...topicWithoutIcon } = topic
                  navigate(`/challenge/${topic.id}`, { 
                    state: { 
                      topic: topicWithoutIcon, 
                      difficulty, 
                      questionCount, 
                      fee, 
                      reward 
                    } 
                  })
                }}
              >
                <Sparkles className="w-5 h-5" />
                Pay & Generate
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
