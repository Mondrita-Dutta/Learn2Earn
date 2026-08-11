import { motion } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"
import { Link } from "react-router-dom"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-secondary-accent/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground-muted">The Next Generation of Learning</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl font-bold tracking-tighter mb-6"
        >
          Learn. <span className="text-gradient">Compete.</span> Earn.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Challenge yourself with AI-generated quizzes on cutting-edge technical topics. Climb the global leaderboard and earn blockchain-based XLM rewards for your expertise.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/dashboard" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary text-white px-8 py-4 rounded-full font-medium transition-all shadow-[0_0_30px_rgba(109,93,246,0.4)] hover:shadow-[0_0_50px_rgba(109,93,246,0.6)] group">
            Start Earning
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#leaderboard" className="w-full sm:w-auto glass hover:bg-surface-elevated text-foreground px-8 py-4 rounded-full text-center font-medium transition-colors border border-border-strong">
            View Leaderboard
          </a>
        </motion.div>
      </div>
    </section>
  )
}
