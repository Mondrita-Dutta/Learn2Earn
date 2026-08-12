import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, XCircle, MinusCircle, ChevronDown, BookOpen } from "lucide-react"
import type { QuestionResult } from "@/lib/mock-results"

interface QuestionReviewProps {
  questions: QuestionResult[]
}

export function QuestionReview({ questions }: QuestionReviewProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id)
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-card border border-border-subtle rounded-3xl p-6 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center border border-border-strong">
          <BookOpen className="w-5 h-5 text-foreground-muted" />
        </div>
        <div>
          <h3 className="text-foreground font-bold tracking-tight">Review Answers</h3>
          <span className="text-sm text-foreground-muted">Detailed question breakdown</span>
        </div>
      </div>

      <div className="space-y-3">
        {questions.map((result, index) => {
          const isExpanded = expandedId === result.question.id
          
          let statusIcon = <MinusCircle className="w-5 h-5 text-warning" />
          let statusColor = "border-warning/20 bg-warning/5"
          let textColor = "text-warning"
          
          if (result.isCorrect) {
            statusIcon = <CheckCircle2 className="w-5 h-5 text-success" />
            statusColor = "border-success/20 bg-success/10"
            textColor = "text-success"
          } else if (!result.isSkipped) {
            statusIcon = <XCircle className="w-5 h-5 text-danger" />
            statusColor = "border-danger/20 bg-danger/10"
            textColor = "text-danger"
          }

          const selectedOption = result.question.options.find(o => o.id === result.selectedOptionId)
          const correctOption = result.question.options.find(o => o.id === result.question.correctOptionId)

          return (
            <div 
              key={result.question.id}
              className={`border rounded-2xl overflow-hidden transition-colors ${isExpanded ? 'border-border-strong bg-surface' : 'border-border-subtle bg-surface/50'}`}
            >
              <button 
                onClick={() => toggleExpand(result.question.id)}
                className="w-full flex items-center gap-4 p-4 text-left hover:bg-surface transition-colors"
              >
                <div className={`w-8 h-8 rounded-full flex shrink-0 items-center justify-center border ${statusColor} ${textColor} font-bold text-sm`}>
                  {index + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {result.question.question}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {statusIcon}
                  <ChevronDown className={`w-4 h-4 text-foreground-subtle transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-border-subtle"
                  >
                    <div className="p-4 space-y-4">
                      <p className="text-sm text-foreground-muted leading-relaxed">
                        {result.question.question}
                      </p>

                      <div className="space-y-2">
                        {/* Selected Answer */}
                        <div className={`p-3 rounded-xl border ${statusColor} flex items-start gap-3`}>
                          <div className="mt-0.5 shrink-0">
                            <span className="text-xs font-bold uppercase tracking-wider text-foreground-subtle block mb-1">Your Answer</span>
                            <div className="flex items-center gap-2">
                              {statusIcon}
                            </div>
                          </div>
                          <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-transparent select-none block mb-1">_</span>
                            <span className={`text-sm ${textColor}`}>
                              {selectedOption ? selectedOption.text : "Skipped"}
                            </span>
                          </div>
                        </div>

                        {/* Correct Answer (if wrong or skipped) */}
                        {(!result.isCorrect) && (
                          <div className="p-3 rounded-xl border border-success/20 bg-success/5 flex items-start gap-3">
                            <div className="mt-0.5 shrink-0">
                              <span className="text-xs font-bold uppercase tracking-wider text-foreground-subtle block mb-1">Correct Answer</span>
                              <CheckCircle2 className="w-5 h-5 text-success" />
                            </div>
                            <div>
                              <span className="text-xs font-bold uppercase tracking-wider text-transparent select-none block mb-1">_</span>
                              <span className="text-sm text-success">
                                {correctOption?.text}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Explanation */}
                      <div className="p-4 rounded-xl bg-surface border border-border-subtle">
                        <span className="text-xs font-bold uppercase tracking-wider text-foreground-subtle block mb-2">Explanation</span>
                        <p className="text-sm text-foreground-muted leading-relaxed">
                          {result.question.explanation || "No explanation provided for this question."}
                        </p>
                      </div>
                      
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
