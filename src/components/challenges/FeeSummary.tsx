import { Coins, Sparkles, AlertCircle } from "lucide-react"

interface FeeSummaryProps {
  fee: number
  maxReward: number
  potentialXp: number
}

export function FeeSummary({ fee, maxReward, potentialXp }: FeeSummaryProps) {
  return (
    <div className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-border-strong rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border-subtle">
        <div className="flex items-center gap-2 text-foreground-muted">
          <Coins className="w-4 h-4 text-warning" />
          <span className="text-sm font-medium">Entry Fee</span>
        </div>
        <span className="text-lg font-bold text-foreground">{fee} XLM</span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground-subtle">Maximum Reward</span>
          <span className="text-success font-semibold">+{maxReward} XLM</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground-subtle">Potential XP</span>
          <div className="flex items-center gap-1 text-primary font-semibold">
            <Sparkles className="w-3 h-3" />
            {potentialXp} XP
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs text-primary/90">
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
        <p>Your entry fee is pooled. Scoring above 80% guarantees your fee back plus a share of the reward pool!</p>
      </div>
    </div>
  )
}
