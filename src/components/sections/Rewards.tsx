import { motion } from "framer-motion"
import { Wallet, CheckCircle2, HandCoins } from "lucide-react"

export function Rewards() {
  const steps = [
    {
      icon: <Wallet className="w-8 h-8 text-primary" />,
      title: "Entry Fee",
      description: "Pay a micro-transaction in XLM to enter a premium challenge. This ensures high-quality participation and builds the reward pool."
    },
    {
      icon: <CheckCircle2 className="w-8 h-8 text-secondary-accent" />,
      title: "Prove Your Skills",
      description: "Pass the AI-generated assessment with a score above 85% to prove your mastery of the subject."
    },
    {
      icon: <HandCoins className="w-8 h-8 text-warning" />,
      title: "Claim Rewards",
      description: "Instantly receive your entry fee back plus a portion of the reward pool, paid directly to your Stellar wallet."
    }
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-warning/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Learn. <span className="text-warning">Earn.</span> Grow.
            </h2>
            <p className="text-foreground-muted text-lg mb-8 leading-relaxed">
              We leverage the speed and low fees of the Stellar blockchain to create a true Learn-to-Earn economy. Your knowledge has real value here.
            </p>

            <div className="space-y-8">
              {steps.map((step, index) => (
                <motion.div 
                  key={step.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex gap-6"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="bg-surface p-3 rounded-xl border border-border-strong">
                      {step.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                    <p className="text-foreground-muted leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-3xl overflow-hidden glass-card p-8 border-warning/20"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-warning/0 via-warning to-warning/0 opacity-50" />
              
              <div className="flex justify-between items-center mb-8 pb-8 border-b border-border-strong">
                <div>
                  <div className="text-sm text-foreground-muted mb-1">Your Balance</div>
                  <div className="text-4xl font-bold text-foreground flex items-center gap-2">
                    450.00 <span className="text-warning text-2xl">XLM</span>
                  </div>
                </div>
                <div className="bg-warning/10 text-warning px-4 py-2 rounded-full font-medium text-sm">
                  +25.00 XLM Today
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm font-medium text-foreground-muted mb-4">Recent Transactions</div>
                {[
                  { title: "React Advanced Challenge", amount: "+15.00 XLM", type: "earn" },
                  { title: "Python Basics Challenge", amount: "+10.00 XLM", type: "earn" },
                  { title: "System Design Entry", amount: "-5.00 XLM", type: "spend" },
                ].map((tx, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-background/50 rounded-xl border border-border-subtle">
                    <div className="font-medium text-foreground">{tx.title}</div>
                    <div className={`font-mono font-medium ${tx.type === 'earn' ? 'text-success' : 'text-foreground-subtle'}`}>
                      {tx.amount}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
