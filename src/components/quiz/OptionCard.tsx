import { CheckCircle2, Circle } from "lucide-react"
import type { QuizOption } from "@/lib/dummy-quiz"

interface OptionCardProps {
  option: QuizOption
  isSelected: boolean
  onClick: () => void
  index: number
}

export function OptionCard({ option, isSelected, onClick, index }: OptionCardProps) {
  const letter = String.fromCharCode(65 + index)

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center gap-4 group ${
        isSelected 
          ? "bg-primary/5 border-primary shadow-sm" 
          : "bg-surface border-border-subtle hover:bg-surface-elevated hover:border-border-strong hover:-translate-y-0.5"
      }`}
    >
      <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${
        isSelected 
          ? 'bg-primary text-white' 
          : 'bg-surface-elevated text-foreground-muted group-hover:text-foreground group-hover:bg-primary/10'
      }`}>
        {letter}
      </div>
      
      <span className={`flex-1 text-sm sm:text-base font-medium leading-relaxed transition-colors ${
        isSelected ? 'text-foreground' : 'text-foreground-muted group-hover:text-foreground'
      }`}>
        {option.text}
      </span>

      <div className={`shrink-0 transition-colors ${isSelected ? 'text-primary' : 'text-foreground-subtle/50 group-hover:text-foreground-muted'}`}>
        {isSelected ? (
          <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
        ) : (
          <Circle className="w-5 h-5 sm:w-6 sm:h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </div>
    </button>
  )
}
