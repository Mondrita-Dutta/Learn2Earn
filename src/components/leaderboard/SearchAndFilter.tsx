import { Search, X } from "lucide-react"

interface SearchAndFilterProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedTopic: string
  onTopicChange: (topic: string) => void
}

export function SearchAndFilter({ 
  searchQuery, 
  onSearchChange, 
  selectedTopic, 
  onTopicChange 
}: SearchAndFilterProps) {
  
  const topics = [
    "All Topics",
    "AI",
    "Frontend",
    "Backend",
    "Blockchain",
    "DSA",
    "Cybersecurity",
    "DevOps",
    "Data Science"
  ]

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-zinc-500" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search learners..."
          className="w-full bg-black/20 border border-white/10 rounded-2xl py-3.5 pl-11 pr-12 text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
        />
        {searchQuery && (
          <button 
            onClick={() => onSearchChange("")}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-zinc-500 hover:text-zinc-300"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Topic Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0">
        {topics.map(topic => (
          <button
            key={topic}
            onClick={() => onTopicChange(topic)}
            className={`
              whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium border transition-colors
              ${selectedTopic === topic 
                ? "bg-white text-black border-white" 
                : "bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10 hover:text-white"}
            `}
          >
            {topic}
          </button>
        ))}
      </div>
    </div>
  )
}
