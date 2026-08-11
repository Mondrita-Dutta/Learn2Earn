import { CheckCircle2, Circle } from "lucide-react"
import type { QuizOption } from "@/lib/dummy-quiz"

interface OptionCardProps {
  option: QuizOption
  isSelected: boolean
  onClick: () => void
}

export function OptionCard({ option, isSelected, onClick }: OptionCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 group ${
        isSelected 
          ? "bg-primary/10 border-primary shadow-[0_0_20px_rgba(109,93,246,0.15)]" 
          : "bg-surface border-border-subtle hover:bg-surface-elevated hover:border-border-strong"
      }`}
    >
      <div className={`shrink-0 transition-colors ${isSelected ? 'text-primary' : 'text-foreground-subtle group-hover:text-foreground-muted'}`}>
        {isSelected ? (
          <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
        ) : (
          <Circle className="w-5 h-5 sm:w-6 sm:h-6" />
        )}
      </div>
      <span className={`text-sm sm:text-base font-medium leading-relaxed transition-colors ${
        isSelected ? 'text-foreground' : 'text-foreground-muted group-hover:text-foreground'
      }`}>
        {option.text}
      </span>
    </button>
  )
}
