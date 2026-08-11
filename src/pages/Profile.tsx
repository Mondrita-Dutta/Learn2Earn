import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

import { ProfileHeader } from "@/components/profile/ProfileHeader"
import { ProfileStatsGrid } from "@/components/profile/ProfileStatsGrid"
import { LearningProgress } from "@/components/profile/LearningProgress"
import { TopicPerformance } from "@/components/profile/TopicPerformance"
import { BadgeCollection } from "@/components/profile/BadgeCollection"
import { QuizHistoryList } from "@/components/profile/QuizHistoryList"
import { ProfileHeaderSkeleton, StatsGridSkeleton, LoadingSkeleton } from "@/components/ui/LoadingSkeleton"
import { ErrorState } from "@/components/ui/ErrorState"
import { EmptyState } from "@/components/ui/EmptyState"

import { 
  mockUserProfile, 
  mockProfileStats, 
  mockTopicPerformances, 
  mockBadges, 
  mockQuizHistory 
} from "@/lib/mock-profile"
import { History } from "lucide-react"

export function Profile() {
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  // Simulate network request
  const loadData = () => {
    setIsLoading(true)
    setIsError(false)
    setTimeout(() => {
      // 95% success rate simulation
      if (Math.random() > 0.95) {
        setIsError(true)
      }
      setIsLoading(false)
    }, 800)
  }

  useEffect(() => {
    loadData()
  }, [])

  if (isError) {
    return (
      <div className="p-4 md:p-8 max-w-7xl mx-auto flex items-center justify-center min-h-[60vh]">
        <ErrorState onRetry={loadData} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 p-4 md:p-8 pb-32 max-w-7xl mx-auto space-y-8">
      
      {/* Page Header */}
      <div>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-black text-foreground tracking-tight mb-2"
        >
          My Profile
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-foreground-muted"
        >
          Track your learning journey, achievements, and challenge performance.
        </motion.p>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            <ProfileHeaderSkeleton />
            <StatsGridSkeleton />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <LoadingSkeleton count={1} className="h-[250px]" />
              <LoadingSkeleton count={1} className="h-[250px]" />
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            <ProfileHeader user={mockUserProfile} />
            <ProfileStatsGrid stats={mockProfileStats} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <LearningProgress 
                currentLevel={mockUserProfile.currentLevel} 
                xpToNextLevel={mockProfileStats.xpToNextLevel} 
                progressPercentage={mockProfileStats.currentLevelXpProgress} 
              />
              <TopicPerformance topics={mockTopicPerformances} />
            </div>

            <BadgeCollection badges={mockBadges} />

            {mockQuizHistory.length > 0 ? (
              <QuizHistoryList history={mockQuizHistory} />
            ) : (
              <EmptyState 
                icon={History}
                title="No Challenge History"
                description="You haven't completed any challenges yet. Start learning to see your history here!"
                actionLabel="Explore Topics"
              />
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
