import { motion } from "framer-motion"
import { Trophy, ChevronRight } from "lucide-react"

export function LeaderboardPreview() {
  const leaders = [
    { rank: 1, name: "Alex Chen", xp: "145,200", accuracy: "98%", xlm: "2,450", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
    { rank: 2, name: "Sarah Jenkins", xp: "132,450", accuracy: "96%", xlm: "1,820", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
    { rank: 3, name: "David Kim", xp: "128,900", accuracy: "95%", xlm: "1,400", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" },
    { rank: 4, name: "Elena Rodriguez", xp: "115,300", accuracy: "92%", xlm: "950", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" },
    { rank: 5, name: "James Wilson", xp: "109,800", accuracy: "90%", xlm: "720", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" }
  ]

  return (
    <section id="leaderboard" className="py-24 bg-surface/30 relative border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="bg-warning/10 p-3 rounded-2xl mb-6">
            <Trophy className="w-8 h-8 text-warning" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Global Leaderboard</h2>
          <p className="text-zinc-400 text-lg">
            Compete with developers worldwide. The top performers share the weekly XLM prize pool.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 p-6 border-b border-white/5 text-sm font-semibold text-zinc-400 uppercase tracking-wider">
              <div className="col-span-2 md:col-span-1 text-center">Rank</div>
              <div className="col-span-6 md:col-span-5">User</div>
              <div className="col-span-4 md:col-span-2 text-right">XP</div>
              <div className="hidden md:block col-span-2 text-right">Accuracy</div>
              <div className="hidden md:block col-span-2 text-right text-warning">XLM Earned</div>
            </div>

            {/* List */}
            <div className="divide-y divide-white/5">
              {leaders.map((leader, index) => (
                <motion.div
                  key={leader.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="grid grid-cols-12 gap-4 p-6 items-center hover:bg-white/5 transition-colors group cursor-pointer"
                >
                  <div className="col-span-2 md:col-span-1 text-center">
                    <span className={`text-lg font-bold ${index === 0 ? 'text-warning' : index === 1 ? 'text-zinc-300' : index === 2 ? 'text-amber-700' : 'text-zinc-500'}`}>
                      #{leader.rank}
                    </span>
                  </div>
                  
                  <div className="col-span-6 md:col-span-5 flex items-center gap-4">
                    <img 
                      src={leader.avatar} 
                      alt={leader.name} 
                      className="w-10 h-10 rounded-full bg-white/10"
                    />
                    <span className="font-medium text-white">{leader.name}</span>
                  </div>

                  <div className="col-span-4 md:col-span-2 text-right font-mono text-zinc-300">
                    {leader.xp}
                  </div>

                  <div className="hidden md:block col-span-2 text-right text-zinc-400">
                    {leader.accuracy}
                  </div>

                  <div className="hidden md:flex col-span-2 justify-end items-center gap-1 font-medium text-warning">
                    {leader.xlm} XLM
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="p-4 border-t border-white/5 bg-white/[0.02] flex justify-center">
              <button className="flex items-center gap-1 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                View Full Rankings
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
