import { motion } from "framer-motion"
import { ShieldCheck, Play, ArrowLeft, Clock, Coins } from "lucide-react"
import { useNavigate } from "react-router-dom"
import type { Topic } from "@/lib/dummy-topics"
import { Button } from "@/components/ui/Button"

interface ReadyScreenProps {
  topic: Topic
  difficulty: string
  questionCount: number
  fee: number
  reward: number
  onStart: () => void
}

export function ReadyScreen({ topic, difficulty, questionCount, fee, reward, onStart }: ReadyScreenProps) {
  const navigate = useNavigate()

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-background">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center max-w-md w-full bg-card border border-border-subtle p-8 rounded-3xl shadow-xl"
      >
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-6">
          <ShieldCheck className="w-8 h-8 text-success" />
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-2 text-center">Challenge Ready!</h2>
        <p className="text-foreground-muted text-center text-sm mb-8">
          Your personalized AI challenge has been generated successfully.
        </p>

        <div className="w-full space-y-3 mb-8">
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
          
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 bg-surface border border-border-subtle rounded-2xl text-center">
              <Clock className="w-4 h-4 text-foreground-muted mx-auto mb-1" />
              <div className="text-lg font-bold text-foreground">{questionCount}</div>
              <div className="text-[10px] text-foreground-subtle uppercase tracking-wider">Questions</div>
            </div>
            <div className="p-4 bg-surface border border-border-subtle rounded-2xl text-center">
              <Coins className="w-4 h-4 text-warning mx-auto mb-1" />
              <div className="text-lg font-bold text-foreground">{fee} XLM</div>
              <div className="text-[10px] text-foreground-subtle uppercase tracking-wider">Entry Fee</div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-success/10 border border-success/20 rounded-2xl">
            <div className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-success" />
              <span className="text-sm text-success font-medium">Max Reward</span>
            </div>
            <span className="text-lg font-bold text-success">+{reward} XLM</span>
          </div>
        </div>

        <div className="flex w-full gap-4">
          <Button 
            onClick={() => {
              sessionStorage.removeItem('quizState')
              sessionStorage.removeItem('quizFlowState')
              sessionStorage.removeItem('quizQuestions')
              navigate('/dashboard/challenges')
            }}
            variant="outline"
            className="flex-1 py-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
          <Button 
            onClick={onStart}
            variant="primary"
            className="flex-[2] py-4"
          >
            Start Challenge
            <Play className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
