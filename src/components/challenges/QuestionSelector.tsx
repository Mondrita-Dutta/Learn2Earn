import { Clock, Sparkles } from "lucide-react"

export type QuestionCount = 3 | 5 | 10 | 20

interface QuestionSelectorProps {
  selected: QuestionCount
  onSelect: (count: QuestionCount) => void
}

export function QuestionSelector({ selected, onSelect }: QuestionSelectorProps) {
  const options = [
    { count: 3 as QuestionCount, time: "~5m", fee: 1, xp: 50 },
    { count: 5 as QuestionCount, time: "~8m", fee: 2, xp: 100 },
    { count: 10 as QuestionCount, time: "~15m", fee: 5, xp: 250 },
    { count: 20 as QuestionCount, time: "~30m", fee: 10, xp: 600 },
  ]

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-foreground">Question Count</h4>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => {
          const isSelected = selected === opt.count
          return (
            <button
              key={opt.count}
              onClick={() => onSelect(opt.count)}
              className={`relative p-3.5 rounded-xl border text-left transition-all ${
                isSelected 
                  ? "bg-primary/5 border-primary/40 shadow-sm -translate-y-0.5" 
                  : "bg-surface border-border-subtle hover:bg-surface-elevated hover:border-border-strong hover:-translate-y-0.5"
              }`}
            >
              <div className={`text-lg font-bold mb-2 ${isSelected ? 'text-foreground' : 'text-foreground-muted'}`}>
                {opt.count} <span className="text-sm font-medium text-foreground-subtle">Qs</span>
              </div>
              
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-foreground-muted">
                    <Clock className="w-3 h-3" />
                    <span>{opt.time}</span>
                  </div>
                  <div className="flex items-center gap-1 text-warning">
                    <span>{opt.fee} XLM</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs border-t border-border-subtle pt-1.5">
                  <span className="text-foreground-subtle">Potential:</span>
                  <div className="flex items-center gap-1 text-primary">
                    <Sparkles className="w-3 h-3" />
                    <span className="font-semibold">{opt.xp} XP</span>
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
