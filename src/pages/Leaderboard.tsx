import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search } from "lucide-react"

import type { LeaderboardPeriod, LeaderboardMetric, LeaderboardUser } from "@/lib/mock-leaderboard"
import { generateMockLeaderboard, mockCurrentUserSummary, mockCurrentUserLeaderboard } from "@/lib/mock-leaderboard"

import { LeaderboardPeriodSelector } from "@/components/leaderboard/LeaderboardPeriodSelector"
import { RankingMetricSelector } from "@/components/leaderboard/RankingMetricSelector"
import { TopPodium } from "@/components/leaderboard/TopPodium"
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable"
import { CurrentUserHighlight } from "@/components/leaderboard/CurrentUserHighlight"
import { SearchAndFilter } from "@/components/leaderboard/SearchAndFilter"
import { UserPerformanceSummary } from "@/components/leaderboard/UserPerformanceSummary"
import { TopPerformers } from "@/components/leaderboard/TopPerformers"
import { LeaderboardInfo } from "@/components/leaderboard/LeaderboardInfo"

export function Leaderboard() {
  const [period, setPeriod] = useState<LeaderboardPeriod>("Global")
  const [metric, setMetric] = useState<LeaderboardMetric>("XP")
  const [searchQuery, setSearchQuery] = useState("")
  const [topicFilter, setTopicFilter] = useState("All Topics")
  
  const [isLoading, setIsLoading] = useState(true)
  const [users, setUsers] = useState<LeaderboardUser[]>([])

  useEffect(() => {
    // Simulate API delay
    setIsLoading(true)
    const timer = setTimeout(() => {
      const data = generateMockLeaderboard(period, metric, searchQuery, topicFilter)
      setUsers(data)
      setIsLoading(false)
    }, 600) // 600ms mock delay
    return () => clearTimeout(timer)
  }, [period, metric, searchQuery, topicFilter])

  // Split into Top 3 and Rest
  const top3 = users.slice(0, 3)
  const restUsers = users.slice(3)

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 p-4 md:p-8 pb-32 max-w-7xl mx-auto">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 mb-3"
          >
            <div className="h-px w-6 bg-gold/50" />
            <span className="text-xs font-bold tracking-widest text-gold uppercase">
              Learn • Compete • Grow
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-black text-foreground tracking-tight mb-2"
          >
            Leaderboard
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-foreground-muted max-w-lg"
          >
            Compete with learners around the world, climb the rankings, and prove your skills.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <LeaderboardPeriodSelector selected={period} onChange={setPeriod} />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8 relative">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card border border-border-subtle p-4 rounded-3xl">
            <RankingMetricSelector selected={metric} onChange={setMetric} />
          </div>

          <SearchAndFilter 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedTopic={topicFilter}
            onTopicChange={setTopicFilter}
          />

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 pt-10"
              >
                {/* Skeleton Loading */}
                <div className="flex justify-center gap-4 mb-8">
                  <div className="w-24 h-32 bg-surface rounded-t-xl animate-pulse" />
                  <div className="w-32 h-40 bg-surface rounded-t-xl animate-pulse" />
                  <div className="w-24 h-28 bg-surface rounded-t-xl animate-pulse" />
                </div>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-20 bg-surface rounded-2xl animate-pulse" />
                ))}
              </motion.div>
            ) : users.length === 0 ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 px-4 text-center bg-card border border-border-subtle rounded-3xl"
              >
                <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-foreground-subtle" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">No learners found</h3>
                <p className="text-foreground-muted mb-6 max-w-sm">
                  We couldn't find anyone matching your search or filter criteria. Try adjusting your terms.
                </p>
                <button 
                  onClick={() => {
                    setSearchQuery("")
                    setTopicFilter("All Topics")
                  }}
                  className="px-6 py-2.5 bg-surface hover:bg-surface-elevated text-foreground rounded-xl font-medium transition-colors"
                >
                  Clear Filters
                </button>
              </motion.div>
            ) : (
              <motion.div 
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {searchQuery === "" && topicFilter === "All Topics" && (
                  <TopPodium topUsers={top3} metric={metric} />
                )}
                <LeaderboardTable users={searchQuery === "" && topicFilter === "All Topics" ? restUsers : users} metric={metric} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Sticky Current User Row */}
          {!isLoading && <CurrentUserHighlight user={mockCurrentUserLeaderboard} metric={metric} />}
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <UserPerformanceSummary summary={mockCurrentUserSummary} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <TopPerformers users={users} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <LeaderboardInfo />
          </motion.div>
        </div>

      </div>
    </div>
  )
}
