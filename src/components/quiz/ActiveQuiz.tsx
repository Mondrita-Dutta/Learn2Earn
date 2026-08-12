import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Pause, ChevronRight, ChevronLeft, Flag, CheckCircle2 } from "lucide-react"
import type { QuizQuestion } from "@/lib/dummy-quiz"
import { OptionCard } from "./OptionCard"
import { PauseModal } from "./PauseModal"
import { SubmitModal } from "./SubmitModal"
import { Button } from "@/components/ui/Button"

interface ActiveQuizProps {
  questions: QuizQuestion[]
  onComplete: (answers: Record<string, string>) => void
}

export function ActiveQuiz({ questions, onComplete }: ActiveQuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [timeLeft, setTimeLeft] = useState(questions.length * 1.5 * 60) // 1.5 mins per question
  
  const [isPauseOpen, setIsPauseOpen] = useState(false)
  const [isSubmitOpen, setIsSubmitOpen] = useState(false)

  const currentQuestion = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1

  // Timer logic
  useEffect(() => {
    if (isPauseOpen || isSubmitOpen || timeLeft <= 0) return
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000)
    return () => clearInterval(timer)
  }, [isPauseOpen, isSubmitOpen, timeLeft])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const handleSelect = (optionId: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionId }))
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }

  const handleSubmit = () => {
    onComplete(answers)
  }

  // Calculate dummy stats for the sidebar
  const answeredCount = Object.keys(answers).length
  const progressPercent = (answeredCount / questions.length) * 100
  const isLowTime = timeLeft < (questions.length * 1.5 * 60 * 0.2) // Less than 20% time remaining

  return (
    <div className="flex-1 flex flex-col xl:flex-row h-full overflow-hidden">
      
      {/* Main Quiz Area */}
      <div className="flex-1 flex flex-col h-full relative overflow-y-auto custom-scrollbar bg-background">
        
        {/* Top Progress Header */}
        <div className="p-4 sm:p-6 pb-0 max-w-3xl w-full mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 sm:gap-3 mb-1.5">
                <span className="font-bold text-base sm:text-lg tracking-tight text-primary">
                  Learn2Earn
                </span>
                <div className="w-1 h-1 rounded-full bg-border-strong" />
                <span className="text-sm font-semibold text-foreground truncate max-w-[150px] sm:max-w-[200px]">
                  {currentQuestion.category}
                </span>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-border-strong" />
                <span className={`hidden sm:inline-flex text-xs font-semibold px-2 py-0.5 rounded-md ${
                  currentQuestion.difficulty === 'Easy' ? 'bg-success/10 text-success' :
                  currentQuestion.difficulty === 'Medium' ? 'bg-warning/10 text-warning' :
                  'bg-danger/10 text-danger'
                }`}>
                  {currentQuestion.difficulty}
                </span>
              </div>
              <div className="text-sm text-foreground-muted font-medium">
                Question {currentIndex + 1} <span className="text-foreground-subtle">/ {questions.length}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className={`px-4 py-2 rounded-xl flex items-center gap-2 font-mono font-bold text-sm sm:text-base transition-colors ${
                timeLeft < 30 ? 'bg-danger/10 text-danger animate-pulse' :
                isLowTime ? 'bg-warning/10 text-warning' :
                'bg-surface text-primary border border-border-subtle'
              }`}>
                {formatTime(timeLeft)}
              </div>
              <button 
                onClick={() => setIsPauseOpen(true)}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface border border-border-subtle hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
              >
                <Pause className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="w-full h-1 bg-surface-elevated rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="flex-1 p-4 sm:p-6 flex flex-col max-w-3xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col"
            >
              <div className="bg-card border border-border-subtle rounded-3xl p-6 sm:p-10 mb-6 shadow-sm">
                <div className="text-[10px] font-bold text-foreground-subtle uppercase tracking-widest mb-4">
                  {currentQuestion.category} • {currentQuestion.difficulty}
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-foreground leading-relaxed mb-8">
                  {currentQuestion.question}
                </h3>
                
                {currentQuestion.codeSnippet && (
                  <div className="bg-[#0A0A0B] border border-border-subtle rounded-2xl p-5 overflow-x-auto mb-8 shadow-inner">
                    <pre className="text-sm font-mono text-foreground-muted leading-relaxed">
                      <code>{currentQuestion.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                <div className="space-y-3">
                  {currentQuestion.options.map((opt, index) => (
                    <OptionCard
                      key={opt.id}
                      option={opt}
                      isSelected={answers[currentQuestion.id] === opt.id}
                      onClick={() => handleSelect(opt.id)}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Navigation */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 pb-8">
            <Button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              variant="outline"
              className="w-full sm:w-auto px-6 py-3"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                onClick={handleNext}
                variant="outline"
                className="flex-1 sm:flex-none px-6 py-3"
              >
                Skip
                <Flag className="w-4 h-4 ml-2" />
              </Button>
              
              {isLastQuestion ? (
                <Button
                  onClick={() => setIsSubmitOpen(true)}
                  variant="primary"
                  className="flex-[2] sm:flex-none px-8 py-3 !bg-success hover:!bg-success/90 !text-white"
                >
                  Submit Challenge
                  <CheckCircle2 className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  variant="primary"
                  className="flex-[2] sm:flex-none px-8 py-3"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>

          {/* Compact Info Panel (Under Question Card) */}
          <div className="flex flex-row items-center justify-between gap-4 p-4 mb-8 bg-surface border border-border-subtle rounded-2xl">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider mb-1">Potential XP</span>
              <span className="text-sm font-semibold text-warning">+250 XP</span>
            </div>
            <div className="w-px h-8 bg-border-subtle hidden sm:block" />
            <div className="flex flex-col sm:items-center">
              <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider mb-1">Max Reward</span>
              <span className="text-sm font-semibold text-warning">Up to 12.5 XLM</span>
            </div>
            <div className="w-px h-8 bg-border-subtle hidden sm:block" />
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-wider mb-1">Accuracy</span>
              <span className="text-sm font-semibold text-primary">85%</span>
            </div>
          </div>

        </div>
      </div>

      <PauseModal 
        isOpen={isPauseOpen} 
        onClose={() => setIsPauseOpen(false)} 
      />
      
      <SubmitModal 
        isOpen={isSubmitOpen} 
        onClose={() => setIsSubmitOpen(false)}
        onSubmit={handleSubmit}
        answeredCount={answeredCount}
        totalCount={questions.length}
      />
    </div>
  )
}
