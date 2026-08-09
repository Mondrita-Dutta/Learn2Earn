import type { QuizQuestion } from "./dummy-quiz"

export interface PerformanceStats {
  score: number
  total: number
  accuracy: number
  rating: "Needs Improvement" | "Getting Started" | "Good" | "Excellent" | "Outstanding"
  correct: number
  incorrect: number
  skipped: number
  timeTakenMs: number
  averageTimeMs: number
  fastestAnswerMs: number
  slowestAnswerMs: number
}

export interface QuestionResult {
  question: QuizQuestion
  selectedOptionId: string | null
  isCorrect: boolean
  isSkipped: boolean
  timeSpentMs: number
}

export interface RewardResult {
  entryFee: number
  maxReward: number
  earnedReward: number
  currency: string
}

export interface XPResult {
  previousXp: number
  earnedXp: number
  newXp: number
  currentLevel: number
  nextLevel: number
  xpForNextLevel: number
  didLevelUp: boolean
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string // lucide icon name mapping can be handled in UI
  progress?: number // 0-100 for badges in progress
  progressText?: string // e.g. "8 / 10 top scores"
  isNewlyUnlocked?: boolean
}

export interface LeaderboardChange {
  previousRank: number
  newRank: number
  rankChange: number // positive means up
}

export interface LearningInsight {
  type: "strength" | "improvement" | "recommendation"
  text: string
}

export interface QuizResult {
  id: string
  topicId: string
  difficulty: string
  timestamp: number
  stats: PerformanceStats
  questions: QuestionResult[]
  reward: RewardResult
  xp: XPResult
  badges: Badge[]
  leaderboard: LeaderboardChange
  insights: LearningInsight[]
}

// Helper to determine max reward based on difficulty
function getMaxReward(difficulty: string): number {
  switch (difficulty.toLowerCase()) {
    case "easy": return 10
    case "medium": return 15
    case "hard": return 20
    default: return 10
  }
}

// Generate a complete mock result set based on the active quiz state
export function generateMockResult(
  topicId: string,
  difficulty: string,
  fee: number,
  questions: QuizQuestion[],
  answers: Record<string, string>,
  totalTimeMs: number
): QuizResult {
  const total = questions.length
  let correct = 0
  let incorrect = 0
  let skipped = 0

  const questionResults: QuestionResult[] = questions.map(q => {
    const selected = answers[q.id] || null
    const isSkipped = !selected
    const isCorrect = selected === q.correctOptionId
    
    if (isSkipped) skipped++
    else if (isCorrect) correct++
    else incorrect++

    return {
      question: q,
      selectedOptionId: selected,
      isCorrect,
      isSkipped,
      timeSpentMs: Math.floor(Math.random() * 15000) + 2000 // Mock time per question
    }
  })

  const score = correct
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0
  
  let rating: PerformanceStats["rating"] = "Needs Improvement"
  if (accuracy >= 95) rating = "Outstanding"
  else if (accuracy >= 80) rating = "Excellent"
  else if (accuracy >= 60) rating = "Good"
  else if (accuracy >= 40) rating = "Getting Started"

  const maxReward = getMaxReward(difficulty)
  // Linear reward calculation based on accuracy
  const earnedReward = Number(((accuracy / 100) * maxReward).toFixed(1))

  // Mock XP calculation
  const earnedXp = Math.round(accuracy * 1.5)
  const previousXp = 1120
  const newXp = previousXp + earnedXp
  const currentLevel = 7
  const xpForNextLevel = 1500
  const didLevelUp = newXp >= xpForNextLevel

  // Mock Badges
  const badges: Badge[] = []
  if (accuracy === 100) {
    badges.push({
      id: "perfect_score",
      name: "Perfect Score",
      description: "Complete a challenge with 100% accuracy.",
      icon: "Star",
      isNewlyUnlocked: true
    })
  }
  badges.push({
    id: "top_performer",
    name: "Top Performer",
    description: "Rank in the top 10% of a challenge.",
    icon: "Trophy",
    progress: 60,
    progressText: "6 / 10 top scores"
  })

  return {
    id: `result_${Date.now()}`,
    topicId,
    difficulty,
    timestamp: Date.now(),
    stats: {
      score,
      total,
      accuracy,
      rating,
      correct,
      incorrect,
      skipped,
      timeTakenMs: totalTimeMs,
      averageTimeMs: total > 0 ? Math.round(totalTimeMs / total) : 0,
      fastestAnswerMs: 2500,
      slowestAnswerMs: 14200
    },
    questions: questionResults,
    reward: {
      entryFee: fee,
      maxReward,
      earnedReward,
      currency: "XLM"
    },
    xp: {
      previousXp,
      earnedXp,
      newXp,
      currentLevel: didLevelUp ? currentLevel + 1 : currentLevel,
      nextLevel: didLevelUp ? currentLevel + 2 : currentLevel + 1,
      xpForNextLevel,
      didLevelUp
    },
    badges,
    leaderboard: {
      previousRank: 247,
      newRank: 198,
      rankChange: 49
    },
    insights: [
      { type: "strength", text: "Strong understanding of core concepts." },
      { type: "improvement", text: "Review advanced implementations and edge cases." },
      { type: "recommendation", text: "Try practical exercises in this domain." }
    ]
  }
}
