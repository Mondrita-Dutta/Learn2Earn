import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { BrainCircuit, CheckCircle2, Circle, AlertCircle, RefreshCw, X } from "lucide-react"
import { Button } from "@/components/ui/Button"

interface GeneratingScreenProps {
  onComplete: () => void
  isReady: boolean
  error: string | null
  onRetry: () => void
  onExit: () => void
}

const steps = [
  "Connecting to AI Engine",
  "Analyzing Topic",
  "Selecting Concepts",
  "Creating Questions",
  "Balancing Difficulty",
  "Finalizing Challenge"
]

export function GeneratingScreen({ onComplete, isReady, error, onRetry, onExit }: GeneratingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    if (error) return;
    
    // Progress through steps every 800ms
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        // If ready, we can rush to the end!
        if (isReady && prev < steps.length - 1) {
          return prev + 1;
        }
        
        // Don't reach the final step until actually ready
        if (prev >= steps.length - 2 && !isReady) {
          return prev;
        }
        
        if (prev >= steps.length - 1) {
          clearInterval(interval)
          if (isReady) {
             setTimeout(onComplete, 600)
          }
          return prev
        }
        return prev + 1
      })
    }, 800)

    return () => clearInterval(interval)
  }, [onComplete, isReady, error])

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-background">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center max-w-md w-full bg-card border border-danger/30 p-8 rounded-3xl shadow-xl"
        >
          <div className="w-16 h-16 bg-danger/10 rounded-full flex items-center justify-center mb-6">
            <AlertCircle className="w-8 h-8 text-danger" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2 text-center">Generation Failed</h2>
          <p className="text-foreground-muted text-center text-sm mb-8">
            {error}
          </p>
          <div className="flex gap-4 w-full">
            <Button variant="outline" onClick={onExit} className="flex-1">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button variant="primary" onClick={onRetry} className="flex-1">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-background">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center max-w-md w-full bg-card border border-border-subtle p-8 rounded-3xl shadow-xl"
      >
        <div className="relative mb-8">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border border-primary/30 rounded-full border-dashed"
          />
          <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center border border-primary/20">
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
                <span className={`text-sm font-medium ${isCurrent ? "text-white" : "text-zinc-500"}`}>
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
