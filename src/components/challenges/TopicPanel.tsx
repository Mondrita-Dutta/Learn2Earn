import { useState } from "react"
import { motion } from "framer-motion"
import { X, Sparkles, Target } from "lucide-react"
import type { Topic } from "@/lib/dummy-topics"
import type { Difficulty } from "./DifficultySelector"
import { DifficultySelector } from "./DifficultySelector"
import type { QuestionCount } from "./QuestionSelector"
import { QuestionSelector } from "./QuestionSelector"
import { FeeSummary } from "./FeeSummary"
import { AIPreview } from "./AIPreview"
import { ConfirmationModal } from "./ConfirmationModal"

interface TopicPanelProps {
  topic: Topic
  onClose: () => void
  isOverlay?: boolean
}

export function TopicPanel({ topic, onClose, isOverlay = false }: TopicPanelProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium")
  const [questionCount, setQuestionCount] = useState<QuestionCount>(5)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const Icon = topic.icon

  // Calculate dummy fee and reward based on selections
  const feeMap: Record<QuestionCount, number> = { 3: 1, 5: 2, 10: 5, 20: 10 }
  const baseFee = feeMap[questionCount]
  const diffMultiplier = difficulty === "Easy" ? 1 : difficulty === "Medium" ? 1.5 : 2
  
  const fee = baseFee
  const maxReward = Math.floor(baseFee * diffMultiplier * 2.5)
  const potentialXp = baseFee * 50 * diffMultiplier

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className={`h-full flex flex-col bg-card border-l border-white/5 ${isOverlay ? 'w-full sm:w-[400px] border-none' : 'w-[400px]'} shadow-2xl relative`}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 sticky top-0 bg-card/80 backdrop-blur-xl z-20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Icon className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white tracking-tight">{topic.name}</h2>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 custom-scrollbar">
          
          {/* Topic Info */}
          <section>
            <p className="text-sm text-zinc-300 leading-relaxed mb-4">
              {topic.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {topic.skills.map((skill, i) => (
                <span key={i} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-medium text-zinc-400">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Configuration */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-primary border-b border-white/5 pb-2">
              <Target className="w-4 h-4" />
              <h3 className="font-semibold text-white">Configure Your Challenge</h3>
            </div>
            
            <DifficultySelector selected={difficulty} onSelect={setDifficulty} />
            <QuestionSelector selected={questionCount} onSelect={setQuestionCount} />
          </section>

          {/* Summaries */}
          <section className="space-y-6">
            <FeeSummary fee={fee} maxReward={maxReward} potentialXp={potentialXp} />
            <AIPreview />
          </section>
          
        </div>

        {/* Bottom Sticky Action */}
        <div className="p-6 border-t border-white/5 bg-card/80 backdrop-blur-xl sticky bottom-0 z-20">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white bg-primary hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)] hover:shadow-[0_0_30px_rgba(109,93,246,0.5)] group"
          >
            <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Generate AI Challenge
          </button>
          <p className="text-center text-[10px] text-zinc-500 mt-3">
            AI will generate a unique quiz based on your configuration.
          </p>
        </div>
      </motion.div>

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        topic={topic}
        difficulty={difficulty}
        questionCount={questionCount}
        fee={fee}
        reward={maxReward}
      />
    </>
  )
}
