import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Search, X } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { TopicCard } from "@/components/challenges/TopicCard"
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
  const navigate = useNavigate()

  const filteredTopics = useMemo(() => dummyTopics.filter(topic => {
    const matchesSearch = topic.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          topic.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = activeFilter === "All" || topic.category === activeFilter
    return matchesSearch && matchesFilter
  }), [searchQuery, activeFilter])

  return (
    <div className="flex flex-col h-full w-full relative max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">AI Topic Challenges</h1>
        <p className="text-zinc-400 max-w-2xl">
          Challenge yourself with AI-generated quizzes across technical domains. Improve your skills, climb the leaderboard and earn XLM rewards.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="relative max-w-2xl">
          <Search className="w-5 h-5 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-card border border-white/5 rounded-2xl pl-12 pr-12 py-3.5 text-white placeholder:text-zinc-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-lg"
          />
          {searchQuery.length > 0 && (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-zinc-300 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-8 overflow-y-auto custom-scrollbar">
        {filteredTopics.map((topic, index) => (
          <TopicCard 
            key={topic.id} 
            topic={topic} 
            index={index}
            isSelected={false}
            onClick={() => navigate(`/dashboard/challenges/${topic.id}`)}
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
  )
}
