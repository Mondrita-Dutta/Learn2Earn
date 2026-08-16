import { useState, useEffect,  useRef } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { GeneratingScreen } from "@/components/quiz/GeneratingScreen"
import { ReadyScreen } from "@/components/quiz/ReadyScreen"
import { ActiveQuiz } from "@/components/quiz/ActiveQuiz"
import { EvaluatingScreen } from "@/components/quiz/EvaluatingScreen"
import { ResultsLayout } from "@/components/results"
import { generateMockResult,   type QuizResult } from "@/lib/mock-results"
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

  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const isGeneratingRef = useRef(false)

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

  // AI Integration: Fetch questions when in 'generating' state
  useEffect(() => {
    if (flowState === "generating" && state?.topic && !errorMsg && questions.length === 0 && !isGeneratingRef.current) {
      isGeneratingRef.current = true;
      
      const fetchQuestions = async () => {
        try {
          console.log("Fetching questions from backend...");
          const response = await fetch("http://localhost:8000/api/ai/generate-questions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              topic: state.topic.name,
              difficulty: state.difficulty || "Medium",
              questionCount: state.questionCount || 5
            })
          });

          console.log("Backend response received:", response.status);
          
          if (!response.ok) {
            const errData = await response.json().catch(() => null);
            throw new Error(errData?.detail || "Failed to generate challenge. Please try again.");
          }

          const data = await response.json();
          console.log("Backend data parsed:", data);
          
          const formattedQs: QuizQuestion[] = data.questions.map((q: any, i: number) => {
            return {
              id: `q-${i + 1}`,
              type: "mcq",
              question: q.question,
              options: q.options,
              correctOptionId: q.correctOptionId,
              category: state.topic.name,
              difficulty: state.difficulty || "Medium",
              explanation: q.explanation
            };
          });
          
          console.log("Setting formatted questions:", formattedQs);
          setQuestions(formattedQs);
        } catch (err: any) {
          console.error("Fetch error:", err);
          setErrorMsg(err.message || "Unable to generate the challenge right now. Please try again.");
        }
      };

      fetchQuestions();
      // No cleanup aborts for now to ensure state is set regardless of StrictMode unmounts
    }
  }, [flowState, state, errorMsg, questions.length]);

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
    setErrorMsg(null)
    isGeneratingRef.current = false
    setFlowState("generating")
  }

  return (
    <div className="w-full h-full flex flex-col p-4 md:p-6 lg:p-8 overflow-y-auto overflow-x-hidden">
      {flowState === "generating" && (
        <GeneratingScreen 
          onComplete={handleGenerationComplete} 
          isReady={questions.length > 0} 
          error={errorMsg}
          onRetry={handleRetry}
          onExit={cleanupAndExit}
        />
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
