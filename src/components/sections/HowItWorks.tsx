import { motion } from "framer-motion"
import { Search, BrainCircuit, Target, Coins, ArrowRight } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: <Search className="w-6 h-6 text-primary" />,
      title: "Choose Topic",
      description: "Select from our vast library of technical topics or upload your own content."
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-secondary-accent" />,
      title: "AI Generates Questions",
      description: "Our advanced AI instantly crafts a unique, challenging quiz tailored to you."
    },
    {
      icon: <Target className="w-6 h-6 text-warning" />,
      title: "Complete Challenge",
      description: "Test your knowledge, beat the clock, and prove your expertise."
    },
    {
      icon: <Coins className="w-6 h-6 text-success" />,
      title: "Earn XP & XLM",
      description: "Get rewarded instantly on the Stellar blockchain for your strong performance."
    }
  ]

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">How It Works</h2>
          <p className="text-foreground-muted text-lg">
            Your journey from learning to earning in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-white/10 to-transparent" />
              )}
              
              <div className="glass-card p-8 rounded-2xl h-full border border-border-subtle group-hover:border-primary/30 transition-colors relative z-10">
                <div className="bg-surface w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-foreground-muted leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="md:hidden flex justify-center my-4 text-zinc-600">
                  <ArrowRight className="w-6 h-6 rotate-90" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
