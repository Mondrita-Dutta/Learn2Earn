import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search } from "lucide-react"
import { TopicCard } from "@/components/challenges/TopicCard"
import { TopicPanel } from "@/components/challenges/TopicPanel"
import { EmptySidebar } from "@/components/challenges/EmptySidebar"
import { dummyTopics } from "@/lib/dummy-topics"

const filters = [
  "All",
  "Programming",
  "Web Development",
  "AI",
  "Blockchain",
  "Cyber Security",
  "Data Science",
  "DevOps",
  "Cloud",
  "Computer Science"
]

export function ChallengesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null)

  const selectedTopic = dummyTopics.find(t => t.id === selectedTopicId)

  const filteredTopics = dummyTopics.filter(topic => {
    const matchesSearch = topic.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          topic.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = activeFilter === "All" || topic.category === activeFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="flex gap-6 h-full w-full relative">
      <div className="flex-1 flex flex-col min-h-0 max-w-5xl mx-auto xl:mx-0">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">AI Topic Challenges</h1>
          <p className="text-zinc-400 max-w-2xl">
            Challenge yourself with AI-generated quizzes across technical domains. Improve your skills, climb the leaderboard and earn XLM rewards.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="relative">
            <Search className="w-5 h-5 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-card border border-white/5 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder:text-zinc-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-lg"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none mask-fade-edges">
            {filters.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-filter"
                      className="absolute inset-0 bg-primary rounded-full shadow-[0_0_15px_rgba(109,93,246,0.3)]"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Topic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-8 overflow-y-auto">
          {filteredTopics.map((topic, index) => (
            <TopicCard 
              key={topic.id} 
              topic={topic} 
              index={index}
              isSelected={selectedTopicId === topic.id}
              onClick={() => setSelectedTopicId(topic.id)}
            />
          ))}
          
          {filteredTopics.length === 0 && (
            <div className="col-span-full py-12 flex flex-col items-center justify-center text-zinc-500">
              <Search className="w-12 h-12 mb-4 opacity-20" />
              <p>No topics found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar Context */}
      <div className="w-[400px] hidden xl:block flex-shrink-0 relative">
        <AnimatePresence mode="wait">
          {selectedTopic ? (
            <TopicPanel 
              key="panel" 
              topic={selectedTopic} 
              onClose={() => setSelectedTopicId(null)} 
            />
          ) : (
            <EmptySidebar key="empty" />
          )}
        </AnimatePresence>
      </div>

      {/* Mobile/Tablet Overlay for Panel */}
      <AnimatePresence>
        {selectedTopic && (
          <div className="xl:hidden fixed inset-0 z-50 flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setSelectedTopicId(null)}
            />
            <TopicPanel 
              topic={selectedTopic} 
              onClose={() => setSelectedTopicId(null)} 
              isOverlay 
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
