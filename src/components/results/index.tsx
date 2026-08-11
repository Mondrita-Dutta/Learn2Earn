import { motion } from "framer-motion"
import type { QuizResult } from "@/lib/mock-results"
import { PerformanceHero } from "./PerformanceHero"
import { XpEarnedCard } from "./XpEarnedCard"
import { XlmRewardCard } from "./XlmRewardCard"
import { LeaderboardImpact } from "./LeaderboardImpact"
import { PerformanceBreakdown } from "./PerformanceBreakdown"
import { LearningInsights } from "./LearningInsights"
import { BadgesSection } from "./BadgesSection"
import { QuestionReview } from "./QuestionReview"
import { ResultsSummary } from "./ResultsSummary"
import { ResultsActions } from "./ResultsActions"

interface ResultsLayoutProps {
  result: QuizResult
  onRetry: () => void
  onExit: () => void
}

export function ResultsLayout({ result, onRetry, onExit }: ResultsLayoutProps) {
  return (
    <div className="w-full max-w-6xl mx-auto pb-24">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-bold text-foreground tracking-tight mb-2">Challenge Complete</h1>
        <p className="text-foreground-muted">Here's how you performed.</p>
      </motion.div>

      <div className="flex flex-col gap-6">
        
        {/* Top Row: Performance Hero */}
        <PerformanceHero stats={result.stats} />

        {/* Second Row: XP, Reward, Leaderboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <XpEarnedCard xp={result.xp} />
          <XlmRewardCard reward={result.reward} />
          <LeaderboardImpact leaderboard={result.leaderboard} />
        </div>

        {/* Third Row: Breakdown & Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PerformanceBreakdown stats={result.stats} />
          <LearningInsights insights={result.insights} />
        </div>

        {/* Badges Section */}
        {result.badges.length > 0 && (
          <BadgesSection badges={result.badges} />
        )}

        {/* Detailed Question Review */}
        <QuestionReview questions={result.questions} />

        {/* Bottom Summary */}
        <ResultsSummary result={result} />

        {/* Action Buttons */}
        <ResultsActions onRetry={onRetry} onExit={onExit} />

      </div>
    </div>
  )
}
