import { motion } from "framer-motion"
import { TrendingUp, Target } from "lucide-react"
import type { TopicPerformance as TopicPerfType } from "@/lib/mock-profile"

interface TopicPerformanceProps {
  topics: TopicPerfType[]
}

export function TopicPerformance({ topics }: TopicPerformanceProps) {
  // Sort topics by accuracy for display
  const sortedTopics = [...topics].sort((a, b) => b.accuracy - a.accuracy)
  const strongest = sortedTopics[0]
  const needsImprovement = sortedTopics[sortedTopics.length - 1]

  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8">
      <h3 className="text-lg font-bold text-foreground mb-6">Topic Performance</h3>
      
      {/* Quick Insights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-surface border border-success/30 rounded-2xl p-4 flex items-center gap-4 shadow-sm shadow-success/5">
          <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6 text-success" />
          </div>
          <div>
            <div className="text-xs font-medium text-success mb-1">Strongest Topic</div>
            <div className="font-bold text-foreground">{strongest?.topicName || "N/A"}</div>
            <div className="text-xs text-foreground-muted mt-0.5">{strongest?.accuracy}% Accuracy</div>
          </div>
        </div>

        <div className="bg-surface border border-yellow-500/30 rounded-2xl p-4 flex items-center gap-4 shadow-sm shadow-yellow-500/5">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center shrink-0">
            <Target className="w-6 h-6 text-yellow-500" />
          </div>
          <div>
            <div className="text-xs font-medium text-yellow-500 mb-1">Needs Improvement</div>
            <div className="font-bold text-foreground">{needsImprovement?.topicName || "N/A"}</div>
            <div className="text-xs text-foreground-muted mt-0.5">{needsImprovement?.accuracy}% Accuracy</div>
          </div>
        </div>
      </div>

      {/* Progress Bars */}
      <div className="space-y-5">
        {sortedTopics.map((topic, idx) => (
          <div key={topic.topicId}>
            <div className="flex justify-between items-end mb-2">
              <span className="font-medium text-foreground">{topic.topicName}</span>
              <span className="text-sm font-bold text-foreground">{topic.accuracy}%</span>
            </div>
            <div className="h-2 w-full bg-surface-elevated rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${topic.accuracy}%` }}
                transition={{ duration: 1, delay: idx * 0.1 }}
                className={`h-full rounded-full ${
                  topic.accuracy >= 90 ? 'bg-success' :
                  topic.accuracy >= 75 ? 'bg-teal-400' :
                  topic.accuracy >= 60 ? 'bg-yellow-500' : 'bg-red-500/80'
                }`}
              />
            </div>
            <div className="text-xs text-foreground-subtle mt-1">
              {topic.challengesCompleted} challenges completed
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
