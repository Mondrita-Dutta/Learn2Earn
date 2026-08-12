import { motion } from "framer-motion"
import { CheckCircle2, XCircle, Clock, ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"
import type { QuizHistoryItem } from "@/lib/mock-profile"

interface QuizHistoryListProps {
  history: QuizHistoryItem[]
}

export function QuizHistoryList({ history }: QuizHistoryListProps) {
  if (history.length === 0) return null

  const getStatusDisplay = (status: QuizHistoryItem['status']) => {
    switch (status) {
      case "Completed":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-md border border-success/20"><CheckCircle2 className="w-3.5 h-3.5" /> Completed</span>
      case "Failed":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-danger bg-danger/10 px-2 py-1 rounded-md border border-danger/20"><XCircle className="w-3.5 h-3.5" /> Failed</span>
      case "In Progress":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-orange-500 bg-orange-500/10 px-2 py-1 rounded-md border border-orange-500/20"><Clock className="w-3.5 h-3.5" /> In Progress</span>
    }
  }

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Easy": return "text-success"
      case "Medium": return "text-warning"
      case "Hard": return "text-danger"
      default: return "text-foreground-muted"
    }
  }

  return (
    <div className="bg-card border border-border-subtle rounded-3xl overflow-hidden">
      <div className="flex items-center justify-between p-6 md:p-8 border-b border-border-subtle">
        <h3 className="text-lg font-bold text-foreground">Recent Challenges</h3>
        <Link 
          to="/dashboard/history" 
          className="text-sm font-medium text-teal-400 hover:text-teal-300 transition-colors flex items-center gap-1"
        >
          View All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-white/[0.02] text-foreground-muted">
            <tr>
              <th className="px-6 py-4 font-medium">Challenge</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium text-right">Score</th>
              <th className="px-6 py-4 font-medium text-right">XP Earned</th>
              <th className="px-6 py-4 font-medium text-right">XLM Earned</th>
              <th className="px-6 py-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {history.map((item, idx) => (
              <motion.tr 
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="hover:bg-white/[0.02] transition-colors group"
              >
                <td className="px-6 py-4">
                  <div className="font-medium text-foreground group-hover:text-foreground transition-colors">{item.topic}</div>
                  <div className={`text-xs font-medium mt-0.5 ${getDifficultyColor(item.difficulty)}`}>{item.difficulty} • {item.questionsCount} Qs</div>
                </td>
                <td className="px-6 py-4 text-foreground-muted">
                  {item.date}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="font-medium text-foreground">{item.score}%</div>
                  <div className="text-xs text-foreground-subtle mt-0.5">Accuracy</div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-medium text-yellow-500">+{item.xpEarned}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="font-medium text-gold">+{item.xlmEarned}</span>
                </td>
                <td className="px-6 py-4">
                  {getStatusDisplay(item.status)}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
