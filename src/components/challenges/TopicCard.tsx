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
      className={`relative p-5 rounded-2xl cursor-pointer transition-all duration-300 group overflow-hidden ${
        isSelected 
          ? "bg-primary/10 border-primary shadow-[0_0_30px_rgba(109,93,246,0.15)]" 
          : "bg-card border-white/5 hover:border-white/20 hover:bg-white/5"
      } border`}
    >
      {/* Hover Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl ${isSelected ? 'bg-primary/20 text-primary' : 'bg-white/5 text-zinc-400 group-hover:text-white group-hover:bg-white/10'} transition-colors`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className={`text-xs font-medium px-2.5 py-1 rounded-full ${
            topic.difficulty === 'Beginner' ? 'bg-success/10 text-success' :
            topic.difficulty === 'Intermediate' ? 'bg-warning/10 text-warning' :
            topic.difficulty === 'Advanced' ? 'bg-danger/10 text-danger' :
            'bg-secondary-accent/10 text-secondary-accent'
          }`}>
            {topic.difficulty}
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-2">{topic.name}</h3>
        <p className="text-sm text-zinc-400 mb-6 line-clamp-2">{topic.description}</p>

        <div className="flex items-center justify-between text-xs font-medium text-zinc-500 pt-4 border-t border-white/5 mt-auto">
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
