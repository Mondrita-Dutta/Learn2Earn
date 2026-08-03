import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { GeneratingScreen } from "@/components/quiz/GeneratingScreen"
import { ReadyScreen } from "@/components/quiz/ReadyScreen"
import { ActiveQuiz } from "@/components/quiz/ActiveQuiz"
import { EvaluatingScreen } from "@/components/quiz/EvaluatingScreen"
import { generateDummyQuiz } from "@/lib/dummy-quiz"
import type { QuizQuestion } from "@/lib/dummy-quiz"

type FlowState = "generating" | "ready" | "active" | "evaluating" | "results"

export function QuizFlow() {
  const location = useLocation()
  const navigate = useNavigate()
  
  // Extract passed state from ConfirmationModal
  const state = location.state as {
    topic?: any
    difficulty?: string
    questionCount?: number
    fee?: number
    reward?: number
  } | null

  const [flowState, setFlowState] = useState<FlowState>("generating")
  const [questions, setQuestions] = useState<QuizQuestion[]>([])

  // Redirect if accessed directly without state
  useEffect(() => {
    if (!state?.topic) {
      navigate("/dashboard/challenges")
    }
  }, [state, navigate])

  if (!state?.topic) return null

  const handleGenerationComplete = () => {
    // Generate dummy questions
    const generated = generateDummyQuiz(
      state.questionCount || 5, 
      state.topic.id, 
      state.difficulty || "Medium"
    )
    setQuestions(generated)
    setFlowState("ready")
  }

  const handleStartChallenge = () => {
    setFlowState("active")
  }

  const handleQuizComplete = (answers: Record<string, string>) => {
    console.log("Submitted answers:", answers)
    setFlowState("evaluating")
  }

  const handleEvaluationComplete = () => {
    setFlowState("results")
  }

  return (
    <>
      {flowState === "generating" && (
        <GeneratingScreen onComplete={handleGenerationComplete} />
      )}
      
      {flowState === "ready" && (
        <ReadyScreen 
          topic={state.topic}
          difficulty={state.difficulty!}
          questionCount={state.questionCount!}
          fee={state.fee!}
          reward={state.reward!}
          onStart={handleStartChallenge}
        />
      )}

      {flowState === "active" && (
        <ActiveQuiz 
          questions={questions}
          onComplete={handleQuizComplete}
        />
      )}

      {flowState === "evaluating" && (
        <EvaluatingScreen onComplete={handleEvaluationComplete} />
      )}

      {flowState === "results" && (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
            <span className="text-4xl">🏆</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Results Coming Next Phase</h2>
          <p className="text-zinc-400 max-w-md mb-8">
            This concludes the frontend flow for Phase 4. The detailed results and rewards breakdown will be implemented in the next phase!
          </p>
          <button 
            onClick={() => navigate('/dashboard/challenges')}
            className="px-8 py-4 rounded-xl font-semibold text-white bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
          >
            Back to Dashboard
          </button>
        </div>
      )}
    </>
  )
}
