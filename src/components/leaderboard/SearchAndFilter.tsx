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
          <Search className="h-5 w-5 text-foreground-subtle" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search learners..."
          className="w-full bg-surface border border-border-strong rounded-2xl py-3.5 pl-11 pr-12 text-foreground placeholder:text-foreground-subtle focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
        />
        {searchQuery && (
          <button 
            onClick={() => onSearchChange("")}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-foreground-subtle hover:text-foreground-muted"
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
                ? "bg-primary/10 text-primary border-primary/20" 
                : "bg-surface text-foreground-muted border-border-strong hover:bg-surface-elevated hover:text-foreground"}
            `}
          >
            {topic}
          </button>
        ))}
      </div>
    </div>
  )
}
