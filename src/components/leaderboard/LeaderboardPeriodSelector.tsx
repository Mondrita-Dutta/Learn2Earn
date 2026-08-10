import { motion } from "framer-motion"
import type { LeaderboardPeriod } from "@/lib/mock-leaderboard"

interface LeaderboardPeriodSelectorProps {
  selected: LeaderboardPeriod
  onChange: (period: LeaderboardPeriod) => void
}

export function LeaderboardPeriodSelector({ selected, onChange }: LeaderboardPeriodSelectorProps) {
  const periods: LeaderboardPeriod[] = ["Global", "Weekly", "Monthly"]

  return (
    <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 w-full sm:w-auto">
      {periods.map((period) => {
        const isActive = selected === period
        return (
          <button
            key={period}
            onClick={() => onChange(period)}
            className={`
              relative flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-sm font-medium transition-colors
              ${isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"}
            `}
          >
            {isActive && (
              <motion.div
                layoutId="active-period"
                className="absolute inset-0 bg-primary/20 border border-primary/30 rounded-xl"
                initial={false}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{period}</span>
          </button>
        )
      })}
    </div>
  )
}
