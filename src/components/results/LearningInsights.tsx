import { motion } from "framer-motion"
import { Sparkles, ArrowUpRight, ArrowDownRight, Lightbulb } from "lucide-react"
import type { LearningInsight } from "@/lib/mock-results"

interface LearningInsightsProps {
  insights: LearningInsight[]
}

export function LearningInsights({ insights }: LearningInsightsProps) {
  
  const getInsightIcon = (type: string) => {
    switch (type) {
      case "strength": return <ArrowUpRight className="w-4 h-4 text-success" />
      case "improvement": return <ArrowDownRight className="w-4 h-4 text-danger" />
      case "recommendation": return <Lightbulb className="w-4 h-4 text-info" />
      default: return null
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "strength": return "bg-success/10 border-success/20 text-success"
      case "improvement": return "bg-danger/10 border-danger/20 text-danger"
      case "recommendation": return "bg-info/10 border-info/20 text-info"
      default: return "bg-surface border-border-strong text-foreground"
    }
  }

  const getInsightTitle = (type: string) => {
    switch (type) {
      case "strength": return "Strengths"
      case "improvement": return "Areas to Improve"
      case "recommendation": return "Recommended Topics"
      default: return "Insight"
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-card border border-border-subtle rounded-3xl p-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] rounded-full pointer-events-none" />
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-foreground font-bold tracking-tight">AI Insights</h3>
            <span className="text-sm text-foreground-muted">Personalized feedback</span>
          </div>
        </div>
        <div className="px-2 py-1 rounded border border-primary/20 bg-primary/10">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Mock AI</span>
        </div>
      </div>

      <div className="space-y-4 relative z-10">
        {insights.map((insight, index) => (
          <div key={index} className={`p-4 rounded-2xl border ${getInsightColor(insight.type)} flex items-start gap-3`}>
            <div className="mt-0.5 shrink-0 bg-background/50 p-1.5 rounded-lg">
              {getInsightIcon(insight.type)}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider block mb-1 opacity-80">
                {getInsightTitle(insight.type)}
              </span>
              <p className="text-sm font-medium leading-relaxed">
                {insight.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
