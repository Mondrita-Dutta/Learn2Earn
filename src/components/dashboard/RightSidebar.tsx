import { Lightbulb, Flame, Gift, ArrowRight, Trophy } from "lucide-react"
import { motion } from "framer-motion"

export function RightSidebar() {
  return (
    <aside className="w-80 hidden xl:flex flex-col gap-6 pl-6">
      {/* Daily Tip */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-card border border-border-subtle p-5 rounded-2xl relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Lightbulb className="w-24 h-24 text-warning" />
        </div>
        <div className="flex items-center gap-2 text-warning mb-3 relative z-10">
          <Lightbulb className="w-5 h-5 fill-warning/20" />
          <h3 className="font-semibold text-sm">Daily Tip</h3>
        </div>
        <p className="text-sm text-foreground-muted leading-relaxed relative z-10">
          Consistency is key! Completing just one AI challenge a day can increase your overall accuracy by 15% over a month.
        </p>
      </motion.div>

      {/* Learning Streak */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-5 rounded-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-danger">
            <Flame className="w-5 h-5 fill-danger/20" />
            <h3 className="font-semibold text-sm">Learning Streak</h3>
          </div>
          <span className="text-xl font-bold text-foreground">7 Days</span>
        </div>
        
        <div className="flex justify-between items-center gap-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border ${i < 4 ? 'bg-danger/20 border-danger/30 text-danger' : i === 4 ? 'bg-danger text-foreground shadow-[0_0_10px_rgba(239,68,68,0.5)] border-danger' : 'bg-surface border-border-subtle text-foreground-subtle'}`}>
                {i < 4 ? <Flame className="w-3.5 h-3.5" /> : day}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Upcoming Rewards */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card border border-border-subtle p-5 rounded-2xl flex-1"
      >
        <div className="flex items-center gap-2 text-success mb-6">
          <Gift className="w-5 h-5 fill-success/20" />
          <h3 className="font-semibold text-sm">Upcoming Rewards</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-3 rounded-xl bg-surface border border-border-subtle hover:border-success/30 transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center text-success">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-foreground">Weekly Top 10</div>
              <div className="text-xs text-foreground-subtle">Ends in 2 days</div>
            </div>
            <div className="text-sm font-semibold text-success">50 XLM</div>
          </div>

          <div className="flex items-center gap-4 p-3 rounded-xl bg-surface border border-border-subtle hover:border-primary/30 transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-foreground">React Mastery</div>
              <div className="text-xs text-foreground-subtle">2/3 challenges</div>
            </div>
            <div className="text-sm font-semibold text-primary">Badge</div>
          </div>
        </div>

        <button className="w-full mt-6 flex items-center justify-center gap-2 text-sm font-medium text-foreground-muted hover:text-foreground transition-colors">
          View All Quests
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </aside>
  )
}
