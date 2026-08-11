import { motion } from "framer-motion"
import { 
  Brain, 
  BarChart3, 
  Coins, 
  Trophy, 
  Medal, 
  Zap, 
  Blocks,
  ShieldCheck
} from "lucide-react"

export function Features() {
  const features = [
    {
      icon: <Brain className="w-6 h-6 text-primary" />,
      title: "AI Generated Questions",
      description: "Infinite unique questions tailored to your exact skill level and topic."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-secondary-accent" />,
      title: "Multiple Difficulty Levels",
      description: "From beginner concepts to senior engineering challenges."
    },
    {
      icon: <Coins className="w-6 h-6 text-warning" />,
      title: "XLM Rewards",
      description: "Earn real crypto for passing difficult technical assessments."
    },
    {
      icon: <Zap className="w-6 h-6 text-success" />,
      title: "Fast Quiz Engine",
      description: "Lightning fast, responsive quiz interface built for speed and focus."
    },
    {
      icon: <Trophy className="w-6 h-6 text-primary" />,
      title: "Leaderboards",
      description: "Compete globally and climb the ranks to become the top learner."
    },
    {
      icon: <Medal className="w-6 h-6 text-secondary-accent" />,
      title: "Achievement Badges",
      description: "Unlock soulbound badges to showcase your verified expertise."
    },
    {
      icon: <Blocks className="w-6 h-6 text-warning" />,
      title: "Blockchain Powered",
      description: "Transparent, immutable reward distribution via Stellar smart contracts."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-success" />,
      title: "Anti-Cheat System",
      description: "Advanced monitoring ensures fair play and genuine learning outcomes."
    }
  ]

  return (
    <section id="features" className="py-24 bg-surface relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Premium Features</h2>
          <p className="text-foreground-muted text-lg">
            Everything you need to accelerate your learning and start earning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-card border border-border-subtle p-6 rounded-2xl hover:bg-surface transition-colors group cursor-default"
            >
              <div className="bg-background w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg border border-border-subtle">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-foreground-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
