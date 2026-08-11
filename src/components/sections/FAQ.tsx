import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

export function FAQ() {
  const faqs = [
    {
      question: "How does the AI question generation work?",
      answer: "We use advanced Large Language Models fine-tuned on technical documentation to generate unique, accurate, and challenging questions. You can even upload your own PDFs or provide a topic, and the AI will create a custom quiz instantly."
    },
    {
      question: "How do I earn XLM rewards?",
      answer: "When you enter a premium challenge, you pay a small entry fee in XLM. If you score above the passing threshold (usually 85%), you get your entry fee back plus a share of the reward pool funded by those who didn't pass."
    },
    {
      question: "Do I need a crypto wallet to play?",
      answer: "Yes, you need a Stellar-compatible wallet (like Freighter or Albedo) to participate in premium challenges and earn rewards. However, you can play practice challenges for free without a wallet."
    },
    {
      question: "Are the smart contracts secure?",
      answer: "Absolutely. All transactions and reward distributions are handled by audited Stellar smart contracts (Soroban). The platform cannot access your funds without your explicit signature."
    },
    {
      question: "How is the leaderboard ranked?",
      answer: "The global leaderboard is ranked primarily by XP (Experience Points) earned through completing challenges, followed by average accuracy and total XLM earned."
    }
  ]

  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Frequently Asked Questions</h2>
          <p className="text-foreground-muted text-lg">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-card border border-border-subtle rounded-2xl overflow-hidden transition-colors hover:border-border-strong"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-semibold text-foreground text-lg">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-foreground-subtle transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-foreground-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
