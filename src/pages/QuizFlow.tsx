import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { GeneratingScreen } from "@/components/quiz/GeneratingScreen"
import { ReadyScreen } from "@/components/quiz/ReadyScreen"
import { ActiveQuiz } from "@/components/quiz/ActiveQuiz"
import { EvaluatingScreen } from "@/components/quiz/EvaluatingScreen"
import { ResultsLayout } from "@/components/results"
import { generateDummyQuiz } from "@/lib/dummy-quiz"
import { generateMockResult, type QuizResult } from "@/lib/mock-results"
import type { QuizQuestion } from "@/lib/dummy-quiz"

type FlowState = "generating" | "ready" | "active" | "evaluating" | "results"

export function QuizFlow() {
  const location = useLocation()
  const navigate = useNavigate()
  
  const [state] = useState<{
    topic?: any
    difficulty?: string
    questionCount?: number
    fee?: number
    reward?: number
  } | null>(() => {
    if (location.state?.topic) {
      try {
        sessionStorage.setItem('quizState', JSON.stringify(location.state))
      } catch (e) {
        console.error("Failed to save quiz state to session storage:", e)
      }
      return location.state
    }
    const saved = sessionStorage.getItem('quizState')
    if (saved) {
      try { return JSON.parse(saved) } catch (e) { return null }
    }
    return null
  })

  const [flowState, setFlowState] = useState<FlowState>(() => {
    const savedFlow = sessionStorage.getItem('quizFlowState')
    return (savedFlow as FlowState) || "generating"
  })

  const [questions, setQuestions] = useState<QuizQuestion[]>(() => {
    const savedQs = sessionStorage.getItem('quizQuestions')
    if (savedQs) {
      try { return JSON.parse(savedQs) } catch (e) { return [] }
    }
    return []
  })

  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    const savedAns = sessionStorage.getItem('quizAnswers')
    if (savedAns) {
      try { return JSON.parse(savedAns) } catch (e) { return {} }
    }
    return {}
  })

  const [quizResult, setQuizResult] = useState<QuizResult | null>(() => {
    const savedRes = sessionStorage.getItem('quizResult')
    if (savedRes) {
      try { return JSON.parse(savedRes) } catch (e) { return null }
    }
    return null
  })

  useEffect(() => {
    if (!state?.topic) {
      navigate("/dashboard/challenges")
    }
  }, [state, navigate])

  useEffect(() => {
    sessionStorage.setItem('quizFlowState', flowState)
    if (questions.length > 0) {
      sessionStorage.setItem('quizQuestions', JSON.stringify(questions))
    }
    if (Object.keys(answers).length > 0) {
      sessionStorage.setItem('quizAnswers', JSON.stringify(answers))
    }
    if (quizResult) {
      sessionStorage.setItem('quizResult', JSON.stringify(quizResult))
    }
  }, [flowState, questions, answers, quizResult])

  if (!state?.topic) return null

  const cleanupAndExit = () => {
    sessionStorage.removeItem('quizState')
    sessionStorage.removeItem('quizFlowState')
    sessionStorage.removeItem('quizQuestions')
    sessionStorage.removeItem('quizAnswers')
    sessionStorage.removeItem('quizResult')
    navigate('/dashboard/challenges')
  }

  const handleGenerationComplete = () => {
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

  const handleQuizComplete = (submittedAnswers: Record<string, string>) => {
    setAnswers(submittedAnswers)
    setFlowState("evaluating")
  }

  const handleEvaluationComplete = () => {
    const totalTimeMs = Object.keys(answers).length * 12000 // Mock total time
    const result = generateMockResult(
      state.topic.id,
      state.difficulty || "Medium",
      state.fee || 0,
      questions,
      answers,
      totalTimeMs
    )
    setQuizResult(result)
    setFlowState("results")
  }

  const handleRetry = () => {
    sessionStorage.removeItem('quizQuestions')
    sessionStorage.removeItem('quizAnswers')
    sessionStorage.removeItem('quizResult')
    setQuestions([])
    setAnswers({})
    setQuizResult(null)
    setFlowState("generating")
  }

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-6 lg:p-8 overflow-y-auto overflow-x-hidden">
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

      {flowState === "results" && quizResult && (
        <ResultsLayout 
          result={quizResult}
          onRetry={handleRetry}
          onExit={cleanupAndExit}
        />
      )}
    </div>
  )
}
