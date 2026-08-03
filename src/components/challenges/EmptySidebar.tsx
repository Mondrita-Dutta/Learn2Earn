import { Search, TrendingUp } from "lucide-react"

export function EmptySidebar() {
  return (
    <div className="h-full flex flex-col gap-6 pl-6">
      
      {/* Empty State Illustration */}
      <div className="bg-card border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center text-center flex-1">
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <Search className="w-10 h-10 text-zinc-500" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Select a Topic</h3>
        <p className="text-zinc-400 text-sm">
          Choose a topic from the grid to configure and begin your AI-generated challenge.
        </p>
      </div>

      {/* Mini Stats / Recommendations */}
      <div className="bg-card border border-white/5 rounded-3xl p-6">
        <div className="flex items-center gap-2 text-primary mb-6">
          <TrendingUp className="w-5 h-5" />
          <h3 className="font-semibold text-sm text-white">Trending Topics</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-sm font-medium text-zinc-200">React Advanced</span>
            <span className="text-xs text-primary">+2k users today</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <span className="text-sm font-medium text-zinc-200">Smart Contracts</span>
            <span className="text-xs text-primary">+1.5k users today</span>
          </div>
        </div>
      </div>

    </div>
  )
}
