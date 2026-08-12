import { BrainCircuit, CheckCircle2 } from "lucide-react"

export function AIPreview() {
  return (
    <div className="bg-surface border border-border-subtle rounded-2xl p-5 shadow-sm">
      <div className="flex items-center gap-2 text-primary mb-4">
        <BrainCircuit className="w-5 h-5" />
        <h4 className="text-sm font-semibold text-foreground">AI Generation Preview</h4>
      </div>
      
      <p className="text-xs text-foreground-muted mb-4 leading-relaxed">
        Our AI engine dynamically generates unique questions for each challenge to ensure fairness and prevent cheating.
      </p>

      <div className="space-y-3">
        <div className="bg-card border border-border-subtle rounded-xl p-3">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1 block">Scenario Based</span>
          <p className="text-sm text-foreground-muted">"You are building a real-time chat application. Which WebSocket pattern best handles..."</p>
        </div>
        
        <div className="bg-card border border-border-subtle rounded-xl p-3">
          <span className="text-[10px] font-bold text-warning uppercase tracking-wider mb-1 block">Code Analysis</span>
          <p className="text-sm text-foreground-muted text-opacity-50 blur-[2px] select-none">"What is the output of the following recursive function..."</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border-subtle flex items-center justify-between text-xs text-foreground-subtle">
        <div className="flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-success" />
          <span>Anti-cheat enabled</span>
        </div>
        <div className="flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-success" />
          <span>Unique per user</span>
        </div>
      </div>
    </div>
  )
}
