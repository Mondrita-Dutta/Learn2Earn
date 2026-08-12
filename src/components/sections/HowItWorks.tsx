import { motion } from "framer-motion"
import { Search, BrainCircuit, Target, Coins } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: <Search className="w-5 h-5 text-foreground-muted" />,
      title: "Choose Topic",
      description: "Select from our vast library of technical topics or upload your own content."
    },
    {
      icon: <BrainCircuit className="w-5 h-5 text-primary" />,
      title: "AI Generates Questions",
      description: "Our advanced AI instantly crafts a unique, challenging quiz tailored to you."
    },
    {
      icon: <Target className="w-5 h-5 text-warning" />,
      title: "Complete Challenge",
      description: "Test your knowledge, beat the clock, and prove your expertise."
    },
    {
      icon: <Coins className="w-5 h-5 text-gold" />,
      title: "Earn XP & XLM",
      description: "Get rewarded instantly on the Stellar blockchain for your strong performance."
    }
  ]

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground tracking-tight">How It Works</h2>
          <p className="text-foreground-muted text-lg">
            Your journey from learning to earning in four simple steps.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Continuous tracking line for Desktop */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-border-subtle" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative flex flex-col md:items-start text-left group"
              >
                {/* Number Indicator on the line */}
                <div className="bg-surface-elevated w-10 h-10 rounded-full flex items-center justify-center border border-border-strong text-foreground font-semibold text-sm mb-8 relative z-10 mx-auto md:mx-0 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all shadow-sm">
                  0{index + 1}
                </div>
                
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <div className="mb-4 bg-surface p-3 rounded-2xl inline-flex group-hover:scale-105 transition-transform">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                  <p className="text-foreground-muted leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
