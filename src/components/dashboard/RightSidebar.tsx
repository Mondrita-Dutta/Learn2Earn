import { Lightbulb, Flame, Gift, ArrowRight, Trophy } from "lucide-react"
import { motion } from "framer-motion"

export function RightSidebar() {
  return (
    <aside className="w-80 hidden xl:flex flex-col gap-6 pl-6">
      {/* Daily Tip */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-surface rounded-3xl p-6 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
          <Lightbulb className="w-24 h-24 text-foreground" />
        </div>
        <div className="flex items-center gap-2 text-foreground-subtle mb-4 relative z-10">
          <Lightbulb className="w-5 h-5" />
          <h3 className="font-semibold text-sm uppercase tracking-wider">Daily Tip</h3>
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
        className="bg-card border border-border-subtle p-6 rounded-3xl shadow-sm"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-foreground-subtle">
            <Flame className="w-5 h-5" />
            <h3 className="font-semibold text-sm uppercase tracking-wider">Learning Streak</h3>
          </div>
          <span className="text-xl font-bold text-foreground">7 Days</span>
        </div>
        
        <div className="flex justify-between items-center gap-2">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${i < 4 ? 'bg-gold/10 text-gold' : i === 4 ? 'bg-gold text-[#17120F]' : 'bg-surface text-foreground-subtle'}`}>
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
        className="bg-card border border-border-subtle p-6 rounded-3xl flex-1 shadow-sm"
      >
        <div className="flex items-center gap-2 text-foreground-subtle mb-6">
          <Gift className="w-5 h-5" />
          <h3 className="font-semibold text-sm uppercase tracking-wider">Upcoming Rewards</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-3 rounded-2xl bg-surface hover:bg-surface-elevated transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-foreground">Weekly Top 10</div>
              <div className="text-xs text-foreground-muted mt-0.5">Ends in 2 days</div>
            </div>
            <div className="text-sm font-bold text-gold">50 XLM</div>
          </div>

          <div className="flex items-center gap-4 p-3 rounded-2xl bg-surface hover:bg-surface-elevated transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-foreground">React Mastery</div>
              <div className="text-xs text-foreground-muted mt-0.5">2/3 challenges</div>
            </div>
            <div className="text-sm font-bold text-primary">Badge</div>
          </div>
        </div>

        <button className="w-full mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-foreground-subtle hover:text-foreground transition-colors py-2 rounded-xl hover:bg-surface">
          View All Quests
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </aside>
  )
}
