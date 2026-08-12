import { motion } from "framer-motion"
import { Users, Clock } from "lucide-react"
import type { Topic } from "@/lib/dummy-topics"

interface TopicCardProps {
  topic: Topic
  index: number
  isSelected: boolean
  onClick: () => void
}

export function TopicCard({ topic, index, isSelected, onClick }: TopicCardProps) {
  const Icon = topic.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 group overflow-hidden ${
        isSelected 
          ? "bg-primary/5 border-primary shadow-sm" 
          : "bg-surface border-border-subtle hover:border-primary/40 hover:bg-surface-elevated hover:shadow-md hover:-translate-y-0.5"
      } border`}
    >
      {/* Hover Accent */}
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-5">
          <div className={`p-3 rounded-xl ${isSelected ? 'bg-primary/10 text-primary' : 'bg-card border border-border-subtle text-foreground-muted group-hover:text-primary group-hover:border-primary/20'} transition-colors`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
            topic.difficulty === 'Beginner' ? 'bg-success/10 text-success border border-success/20' :
            topic.difficulty === 'Intermediate' ? 'bg-warning/10 text-warning border border-warning/20' :
            topic.difficulty === 'Advanced' ? 'bg-danger/10 text-danger border border-danger/20' :
            'bg-border-subtle text-foreground-muted'
          }`}>
            {topic.difficulty}
          </div>
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2">{topic.name}</h3>
        <p className="text-sm text-foreground-muted mb-6 line-clamp-2">{topic.description}</p>

        <div className="flex items-center justify-between text-xs font-medium text-foreground-subtle pt-4 border-t border-border-subtle mt-auto">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>{topic.conceptCount}+ concepts</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{topic.timeEst}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
