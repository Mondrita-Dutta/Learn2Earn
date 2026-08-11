import { Outlet, Link } from "react-router-dom"
import { BrainCircuit, X } from "lucide-react"

export function QuizLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 flex flex-col">
      {/* Minimal Header */}
      <header className="h-16 border-b border-border-subtle bg-background/50 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-40">
        <Link to="/dashboard" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
            <BrainCircuit className="w-5 h-5 text-primary" />
          </div>
          <span className="font-bold text-lg tracking-tight hidden sm:block">Learn2Earn</span>
        </Link>
        
        {/* We'll handle the pause/exit logic via a modal inside the active quiz component, 
            but this provides a fallback safe exit if they are stuck on loading */}
        <Link 
          to="/dashboard/challenges"
          className="flex items-center gap-2 text-sm font-medium text-foreground-muted hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
          Exit Challenge
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden flex flex-col">
        <Outlet />
      </main>
    </div>
  )
}
