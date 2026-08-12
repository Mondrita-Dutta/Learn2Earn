import { Zap, Shield, Flame } from "lucide-react"

export type Difficulty = "Easy" | "Medium" | "Hard"

interface DifficultySelectorProps {
  selected: Difficulty
  onSelect: (diff: Difficulty) => void
}

export function DifficultySelector({ selected, onSelect }: DifficultySelectorProps) {
  const options = [
    { 
      id: "Easy" as Difficulty, 
      label: "Easy", 
      icon: Zap, 
      color: "text-success", 
      bg: "bg-success/10",
      border: "border-success/30",
      xp: "1x",
      desc: "Beginner level concepts"
    },
    { 
      id: "Medium" as Difficulty, 
      label: "Medium", 
      icon: Shield, 
      color: "text-warning", 
      bg: "bg-warning/10",
      border: "border-warning/30",
      xp: "1.5x",
      desc: "Intermediate knowledge"
    },
    { 
      id: "Hard" as Difficulty, 
      label: "Hard", 
      icon: Flame, 
      color: "text-danger", 
      bg: "bg-danger/10",
      border: "border-danger/30",
      xp: "2x",
      desc: "Advanced edge cases"
    }
  ]

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-foreground">Select Difficulty</h4>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {options.map((opt) => {
          const Icon = opt.icon
          const isSelected = selected === opt.id
          
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              className={`relative p-3.5 rounded-xl border text-left transition-all ${
                isSelected 
                  ? `${opt.bg} ${opt.border} shadow-sm -translate-y-0.5` 
                  : "bg-surface border-border-subtle hover:bg-surface-elevated hover:border-border-strong hover:-translate-y-0.5"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-4 h-4 ${opt.color}`} />
                <span className="text-xs font-bold text-foreground bg-surface-elevated px-1.5 py-0.5 rounded-md">
                  {opt.xp} XP
                </span>
              </div>
              <div className={`font-semibold text-sm mb-1 ${isSelected ? 'text-foreground' : 'text-foreground-muted'}`}>
                {opt.label}
              </div>
              <div className="text-[10px] text-foreground-subtle leading-tight">
                {opt.desc}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
