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
      description: "Infinite unique questions tailored to your exact skill level and topic. Our engine dynamically adjusts to keep you challenged.",
      span: "md:col-span-2 md:row-span-2",
      highlight: true
    },
    {
      icon: <Coins className="w-5 h-5 text-gold" />,
      title: "XLM Rewards",
      description: "Earn real crypto for passing difficult technical assessments.",
      span: "md:col-span-1",
      highlight: false
    },
    {
      icon: <Trophy className="w-5 h-5 text-foreground" />,
      title: "Global Leaderboards",
      description: "Compete globally and climb the ranks.",
      span: "md:col-span-1",
      highlight: false
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-foreground-muted" />,
      title: "Dynamic Difficulty",
      description: "From beginner concepts to senior engineering challenges.",
      span: "md:col-span-1",
      highlight: false
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-success" />,
      title: "Anti-Cheat",
      description: "Advanced monitoring ensures fair play.",
      span: "md:col-span-1",
      highlight: false
    },
    {
      icon: <Blocks className="w-6 h-6 text-primary" />,
      title: "Blockchain Powered",
      description: "Transparent, immutable reward distribution via Stellar smart contracts.",
      span: "md:col-span-2",
      highlight: true
    },
    {
      icon: <Medal className="w-5 h-5 text-yellow" />,
      title: "Achievement Badges",
      description: "Unlock soulbound badges to showcase expertise.",
      span: "md:col-span-1",
      highlight: false
    },
    {
      icon: <Zap className="w-5 h-5 text-foreground-muted" />,
      title: "Fast Engine",
      description: "Lightning fast, responsive quiz interface.",
      span: "md:col-span-1",
      highlight: false
    }
  ]

  return (
    <section id="features" className="py-32 bg-surface relative">
      <div className="container mx-auto px-6">
        <div className="text-left md:text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground tracking-tight">Premium Features</h2>
          <p className="text-foreground-muted text-lg">
            Everything you need to accelerate your learning and start earning, designed with uncompromising quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`rounded-3xl p-8 transition-colors group cursor-default flex flex-col justify-between
                ${feature.span} 
                ${feature.highlight ? 'bg-surface-elevated' : 'bg-background'}
              `}
            >
              <div className="mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform
                  ${feature.highlight ? 'bg-background shadow-sm' : 'bg-surface'}
                `}>
                  {feature.icon}
                </div>
                <h3 className={`font-semibold text-foreground mb-3 ${feature.highlight ? 'text-2xl' : 'text-lg'}`}>
                  {feature.title}
                </h3>
                <p className="text-foreground-muted leading-relaxed text-sm md:text-base">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
