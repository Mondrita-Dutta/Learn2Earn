import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Pause, ChevronRight, ChevronLeft, Flag, CheckCircle2 } from "lucide-react"
import type { QuizQuestion } from "@/lib/dummy-quiz"
import { OptionCard } from "./OptionCard"
import { PauseModal } from "./PauseModal"
import { SubmitModal } from "./SubmitModal"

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
      <div className="flex-1 flex flex-col h-full relative overflow-y-auto custom-scrollbar">
        
        {/* Top Progress Header */}
        <div className="p-6 pb-0 max-w-4xl w-full mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <div className="text-sm text-zinc-400 font-medium mb-1">
                Question {currentIndex + 1} of {questions.length}
              </div>
              <div className="text-2xl font-bold text-white tracking-tight">
                {currentQuestion.category}
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className={`px-4 py-2 rounded-xl flex items-center gap-2 font-mono font-bold text-lg border ${
                isLowTime 
                  ? 'bg-danger/10 text-danger border-danger/20 animate-pulse' 
                  : 'bg-white/5 text-white border-white/5'
              }`}>
                {formatTime(timeLeft)}
              </div>
              <button 
                onClick={() => setIsPauseOpen(true)}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
              >
                <Pause className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Mobile Stats Row (Hidden on Desktop) */}
          <div className="flex items-center justify-between xl:hidden mt-4 bg-white/5 border border-white/5 rounded-xl p-3">
            <div className="flex flex-col">
              <span className="text-[10px] text-zinc-500 uppercase">Est. Reward</span>
              <span className="text-sm font-bold text-success">~12.5 XLM</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-zinc-500 uppercase">Accuracy</span>
              <span className="text-sm font-bold text-primary">85%</span>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="flex-1 p-6 flex flex-col max-w-4xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col"
            >
              <div className="bg-card border border-white/5 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl">
                <div className="inline-flex px-2.5 py-1 rounded-full bg-white/5 text-xs font-semibold text-zinc-400 mb-4">
                  {currentQuestion.difficulty}
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white leading-relaxed mb-6">
                  {currentQuestion.question}
                </h3>
                
                {currentQuestion.codeSnippet && (
                  <div className="bg-[#0D0D0F] border border-white/10 rounded-xl p-4 overflow-x-auto mb-6">
                    <pre className="text-sm font-mono text-zinc-300">
                      <code>{currentQuestion.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                <div className="space-y-3">
                  {currentQuestion.options.map((opt) => (
                    <OptionCard
                      key={opt.id}
                      option={opt}
                      isSelected={answers[currentQuestion.id] === opt.id}
                      onClick={() => handleSelect(opt.id)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Navigation */}
          <div className="flex items-center justify-between pt-4 pb-8">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            
            <div className="flex items-center gap-3">
              <button
                onClick={handleNext}
                className="px-6 py-3 rounded-xl font-semibold text-zinc-400 hover:text-white hover:bg-white/5 transition-colors flex items-center gap-2"
              >
                Skip
                <Flag className="w-4 h-4" />
              </button>
              
              {isLastQuestion ? (
                <button
                  onClick={() => setIsSubmitOpen(true)}
                  className="px-6 py-3 rounded-xl font-semibold text-white bg-success hover:bg-success/90 transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center gap-2"
                >
                  Submit Challenge
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-6 py-3 rounded-xl font-semibold text-white bg-primary hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)] flex items-center gap-2"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar (Desktop) */}
      <div className="w-[320px] hidden xl:flex flex-col bg-card border-l border-white/5 h-full relative">
        <div className="p-6 sticky top-0">
          <h4 className="text-lg font-bold text-white mb-6">Challenge Info</h4>
          
          <div className="space-y-4">
            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
              <div className="text-xs text-zinc-500 mb-1">Progress</div>
              <div className="text-xl font-bold text-white">{answeredCount} / {questions.length}</div>
              <div className="text-xs text-zinc-400 mt-1">Questions answered</div>
            </div>
            
            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
              <div className="text-xs text-zinc-500 mb-1">Estimated Reward</div>
              <div className="text-xl font-bold text-success">~12.5 XLM</div>
              <div className="text-xs text-zinc-400 mt-1">Based on current difficulty</div>
            </div>

            <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl">
              <div className="text-xs text-primary/70 mb-1">Current Accuracy</div>
              <div className="text-xl font-bold text-primary">85%</div>
              <div className="text-xs text-primary/60 mt-1">Simulated projection</div>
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
