import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { WalletCard } from "@/components/rewards/WalletCard"
import { RewardOverview } from "@/components/rewards/RewardOverview"
import { EarningsChart } from "@/components/rewards/EarningsChart"
import { RewardBreakdown } from "@/components/rewards/RewardBreakdown"
import { TransactionHistory } from "@/components/rewards/TransactionHistory"
import { LoadingSkeleton, StatsGridSkeleton } from "@/components/ui/LoadingSkeleton"
import { ErrorState } from "@/components/ui/ErrorState"
import { mockRewardSummary, mockWalletSummary, mockRewardBreakdown, mockTransactions } from "@/lib/mock-rewards"

export function Rewards() {
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState(false)

  const loadData = () => {
    setIsLoading(true)
    setIsError(false)
    setTimeout(() => {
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
          Rewards
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-foreground-muted"
        >
          Track your XLM earnings, wallet balance, and challenge rewards.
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
            <LoadingSkeleton count={1} className="h-48" />
            <StatsGridSkeleton />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <LoadingSkeleton count={1} className="h-80" />
              </div>
              <LoadingSkeleton count={1} className="h-80" />
            </div>
            <LoadingSkeleton count={1} className="h-96" />
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Wallet Integration Card */}
            <WalletCard wallet={mockWalletSummary} />

            {/* High-level Statistics */}
            <RewardOverview summary={mockRewardSummary} />

            {/* Charts & Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 h-full">
                <EarningsChart />
              </div>
              <div className="h-full">
                <RewardBreakdown breakdown={mockRewardBreakdown} />
              </div>
            </div>

            {/* Transaction Data Table */}
            <TransactionHistory transactions={mockTransactions} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
