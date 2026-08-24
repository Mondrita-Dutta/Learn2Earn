import { useState, useEffect, useRef } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { GeneratingScreen } from "@/components/quiz/GeneratingScreen"
import { ReadyScreen } from "@/components/quiz/ReadyScreen"
import { ActiveQuiz } from "@/components/quiz/ActiveQuiz"
import { EvaluatingScreen } from "@/components/quiz/EvaluatingScreen"
import { ResultsLayout } from "@/components/results"
import type { QuizResult } from "@/lib/mock-results"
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

  const [challengeId, setChallengeId] = useState<string | null>(() => {
    return sessionStorage.getItem('quizChallengeId') || null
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
    if (challengeId) {
      sessionStorage.setItem('quizChallengeId', challengeId)
    }
    if (questions.length > 0) {
      sessionStorage.setItem('quizQuestions', JSON.stringify(questions))
    }
    if (Object.keys(answers).length > 0) {
      sessionStorage.setItem('quizAnswers', JSON.stringify(answers))
    }
    if (quizResult) {
      sessionStorage.setItem('quizResult', JSON.stringify(quizResult))
    }
  }, [flowState, challengeId, questions, answers, quizResult])

  // AI Integration: Fetch questions when in 'generating' state
  useEffect(() => {
    if (flowState === "generating" && state?.topic && !errorMsg && questions.length === 0 && !isGeneratingRef.current) {
      isGeneratingRef.current = true;
      
      const fetchQuestions = async () => {
        try {
          console.log("Fetching challenge from backend...");
          const response = await fetch("http://localhost:8000/api/challenges/generate", {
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

          if (!response.ok) {
            const errData = await response.json().catch(() => null);
            throw new Error(errData?.detail || "Failed to generate challenge. Please try again.");
          }

          const data = await response.json();
          setChallengeId(data.challengeId);
          
          const formattedQs: QuizQuestion[] = data.questions.map((q: any) => ({
            id: q.id,
            type: q.type,
            question: q.question,
            options: q.options,
            category: q.category,
            difficulty: q.difficulty
          }));
          
          setQuestions(formattedQs);
        } catch (err: any) {
          console.error("Fetch error:", err);
          setErrorMsg(err.message || "Unable to generate the challenge right now. Please try again.");
        }
      };

      fetchQuestions();
    }
  }, [flowState, state, errorMsg, questions.length]);

  if (!state?.topic) return null

  const cleanupAndExit = () => {
    sessionStorage.removeItem('quizState')
    sessionStorage.removeItem('quizFlowState')
    sessionStorage.removeItem('quizChallengeId')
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

  // Evaluation Integration: Submit answers to backend
  useEffect(() => {
    if (flowState === "evaluating" && challengeId && !quizResult) {
      const submitChallenge = async () => {
        try {
          const totalTimeMs = Object.keys(answers).length * 12000 // Mock time
          
          const response = await fetch(`http://localhost:8000/api/challenges/${challengeId}/submit`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              answers: answers,
              timeTakenMs: totalTimeMs
            })
          });

          if (!response.ok) {
            const errData = await response.json().catch(() => null);
            throw new Error(errData?.detail || "Failed to submit challenge.");
          }

          const resultData = await response.json();
          setQuizResult(resultData as QuizResult);
          setFlowState("results");
        } catch (err: any) {
          console.error("Submit error:", err);
          setErrorMsg(err.message || "Failed to evaluate challenge. Please try again.");
          setFlowState("generating");
        }
      };
      
      submitChallenge();
    }
  }, [flowState, challengeId, answers, quizResult]);

  const handleEvaluationComplete = () => {
    // This is called by EvaluatingScreen's timeout. 
    // If backend finishes before 2s, this does nothing because we already transitioned to results.
    // If backend takes longer, this waits until quizResult is set.
    if (quizResult) {
      setFlowState("results")
    }
  }

  const handleRetry = () => {
    sessionStorage.removeItem('quizQuestions')
    sessionStorage.removeItem('quizAnswers')
    sessionStorage.removeItem('quizResult')
    sessionStorage.removeItem('quizChallengeId')
    setQuestions([])
    setAnswers({})
    setQuizResult(null)
    setChallengeId(null)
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
