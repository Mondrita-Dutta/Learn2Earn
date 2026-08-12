import { motion } from "framer-motion"
import { ArrowRight, Star } from "lucide-react"
import { Link } from "react-router-dom"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 lg:pt-0 overflow-hidden bg-background">
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[85vh]">
          
          {/* Left: Typography & CTAs */}
          <div className="flex flex-col items-start text-left max-w-xl z-20 pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-elevated mb-10"
            >
              <Star className="w-4 h-4 text-gold fill-gold" />
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-foreground-subtle">The Next Generation of Learning</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl sm:text-7xl lg:text-[5.5rem] font-bold tracking-tight mb-8 leading-[1.05]"
            >
              <span className="text-foreground block">Learn.</span>
              <span className="text-foreground block">Compete.</span>
              <span className="text-gold block">Earn.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-foreground-muted mb-12 leading-relaxed max-w-md"
            >
              Challenge yourself with AI-generated quizzes on cutting-edge technical topics. Climb the global leaderboard and earn blockchain-based XLM rewards for your expertise.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Link 
                to="/dashboard" 
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gold hover:opacity-90 text-[#17120F] px-8 py-3.5 rounded-full font-semibold transition-all group shadow-sm text-sm"
              >
                Start Earning
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a 
                href="#leaderboard" 
                className="w-full sm:w-auto bg-surface-elevated hover:bg-surface-highlight text-white px-8 py-3.5 rounded-full text-center font-semibold transition-colors text-sm"
              >
                View Leaderboard
              </a>
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Right: Full Bleed Image overlaying the right side */}
      <div className="absolute inset-0 z-0 hidden lg:block pointer-events-none">
        <div className="absolute right-0 top-0 bottom-0 w-[55%] h-full">
          <img 
            src="/hero-image.png" 
            alt="Learn2Earn Aesthetic" 
            className="w-full h-full object-cover object-left" 
            style={{ maskImage: 'linear-gradient(to right, transparent, black 25%, black 100%)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 25%, black 100%)' }}
          />
        </div>
      </div>
    </section>
  )
}
