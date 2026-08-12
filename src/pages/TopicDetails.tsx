import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { ArrowLeft, Sparkles, Target } from "lucide-react"
import { dummyTopics } from "@/lib/dummy-topics"
import { DifficultySelector, type Difficulty } from "@/components/challenges/DifficultySelector"
import { QuestionSelector, type QuestionCount } from "@/components/challenges/QuestionSelector"
import { FeeSummary } from "@/components/challenges/FeeSummary"
import { AIPreview } from "@/components/challenges/AIPreview"
import { ConfirmationModal } from "@/components/challenges/ConfirmationModal"
import { Card } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"

export function TopicDetails() {
  const { topicId } = useParams()
  const navigate = useNavigate()
  const topic = dummyTopics.find(t => t.id === topicId)

  const [difficulty, setDifficulty] = useState<Difficulty>("Medium")
  const [questionCount, setQuestionCount] = useState<QuestionCount>(5)
  const [isModalOpen, setIsModalOpen] = useState(false)

  if (!topic) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-bold text-foreground mb-2">Topic Not Found</h2>
        <button 
          onClick={() => navigate('/dashboard/challenges')}
          className="mt-4 px-6 py-2 bg-surface rounded-xl text-foreground-muted hover:text-foreground transition-colors"
        >
          Go Back
        </button>
      </div>
    )
  }

  const Icon = topic.icon

  // Calculate dummy fee and reward based on selections
  const feeMap: Record<QuestionCount, number> = { 3: 1, 5: 2, 10: 5, 20: 10 }
  const baseFee = feeMap[questionCount]
  const diffMultiplier = difficulty === "Easy" ? 1 : difficulty === "Medium" ? 1.5 : 2
  
  const fee = baseFee
  const maxReward = Math.floor(baseFee * diffMultiplier * 2.5)
  const potentialXp = baseFee * 50 * diffMultiplier

  return (
    <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full pb-8">
      
      <button 
        onClick={() => navigate('/dashboard/challenges')}
        className="flex items-center gap-2 text-foreground-muted hover:text-foreground transition-colors mb-6 self-start"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Challenges
      </button>

      <Card className="p-6 sm:p-10 relative overflow-hidden shadow-none border-border-subtle bg-surface">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10 relative z-10 border-b border-border-subtle pb-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
            <Icon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground tracking-tight mb-2">{topic.name}</h1>
            <p className="text-foreground-muted max-w-2xl">{topic.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 relative z-10">
          
          {/* Left Column: Configuration */}
          <div className="space-y-8">
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-primary border-b border-border-subtle pb-2">
                <Target className="w-5 h-5" />
                <h3 className="font-semibold text-foreground text-lg">Configure Challenge</h3>
              </div>
              
              <DifficultySelector selected={difficulty} onSelect={setDifficulty} />
              <QuestionSelector selected={questionCount} onSelect={setQuestionCount} />
            </section>
          </div>

          {/* Right Column: Summaries & Action */}
          <div className="space-y-6">
            <FeeSummary fee={fee} maxReward={maxReward} potentialXp={potentialXp} />
            <AIPreview />
            
            <div className="pt-4">
              <Button 
                onClick={() => setIsModalOpen(true)}
                variant="primary"
                className="w-full py-4 text-base group"
              >
                <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Generate AI Challenge
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        topic={topic}
        difficulty={difficulty}
        questionCount={questionCount}
        fee={fee}
        reward={maxReward}
      />
    </div>
  )
}
