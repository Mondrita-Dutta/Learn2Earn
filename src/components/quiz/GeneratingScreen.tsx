import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { BrainCircuit, CheckCircle2, Circle } from "lucide-react"

interface GeneratingScreenProps {
  onComplete: () => void
}

const steps = [
  "Analyzing Topic",
  "Selecting Concepts",
  "Creating Questions",
  "Balancing Difficulty",
  "Finalizing Challenge"
]

export function GeneratingScreen({ onComplete }: GeneratingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    // Progress through steps every 500ms
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(interval)
          setTimeout(onComplete, 600) // Small delay before transitioning
          return prev
        }
        return prev + 1
      })
    }, 500)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 flex flex-col items-center max-w-md w-full"
      >
        <div className="relative mb-8">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border border-primary/30 rounded-full border-dashed"
          />
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shadow-[0_0_30px_rgba(109,93,246,0.3)]">
            <BrainCircuit className="w-10 h-10 text-primary" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-2 text-center">Generating Your AI Challenge...</h2>
        <p className="text-foreground-muted text-center text-sm mb-12">
          Our AI is creating a unique challenge tailored to your selected topic and difficulty.
        </p>

        <div className="w-full space-y-4">
          {steps.map((step, index) => {
            const isCompleted = index <= currentStep
            const isCurrent = index === currentStep

            return (
              <motion.div 
                key={step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isCompleted ? 1 : 0.4, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3"
              >
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </motion.div>
                ) : (
                  <Circle className="w-5 h-5 text-zinc-600" />
                )}
                <span className={`text-sm font-medium ${isCompleted ? 'text-foreground' : 'text-foreground-subtle'}`}>
                  {step}
                </span>
                {isCurrent && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="ml-auto w-1.5 h-1.5 bg-primary rounded-full"
                  />
                )}
              </motion.div>
            )
          })}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-surface rounded-full mt-10 overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </motion.div>
    </div>
  )
}
