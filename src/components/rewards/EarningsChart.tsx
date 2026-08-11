import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { generateMockChartData } from "@/lib/mock-rewards"

export function EarningsChart() {
  const [timeFilter, setTimeFilter] = useState<"7D" | "30D">("30D")

  // Generate data based on filter
  const data = useMemo(() => {
    const days = timeFilter === "7D" ? 7 : 30
    return generateMockChartData(days)
  }, [timeFilter])

  // Find max for scaling
  const maxAmount = Math.max(...data.map(d => d.amount), 20) // Ensure at least 20 for Y scale

  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h3 className="text-lg font-bold text-foreground mb-1">Earnings Over Time</h3>
          <p className="text-sm text-foreground-muted">Total XLM rewarded for completed challenges</p>
        </div>

        <div className="flex bg-surface-elevated rounded-xl p-1 border border-border-subtle">
          {(["7D", "30D"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setTimeFilter(filter)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                timeFilter === filter 
                  ? "bg-surface-elevated text-foreground shadow-sm" 
                  : "text-foreground-subtle hover:text-foreground-muted hover:bg-surface"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* CSS-based Bar Chart */}
      <div className="h-64 mt-4 flex items-end gap-1 relative">
        {/* Y-Axis lines (decorative) */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          {[1, 0.75, 0.5, 0.25, 0].map((step, i) => (
            <div key={i} className="w-full border-t border-border-subtle flex items-start">
              <span className="text-[10px] text-zinc-600 -mt-2.5 bg-card pr-2">
                {(maxAmount * step).toFixed(0)} XLM
              </span>
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="w-full h-full flex items-end gap-1 sm:gap-2 px-10 relative z-10">
          {data.map((point, i) => {
            const heightPercentage = (point.amount / maxAmount) * 100
            
            // Only show dates for a few points to prevent clutter
            const showDate = data.length <= 7 || i % Math.ceil(data.length / 5) === 0

            return (
              <div key={point.date} className="flex-1 flex flex-col justify-end items-center h-full group relative">
                {/* Tooltip */}
                <div className="absolute -top-10 bg-surface-elevated text-foreground text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20 shadow-xl border border-border-strong">
                  {point.amount} XLM
                  <div className="text-[10px] text-foreground-muted font-normal">{new Date(point.date).toLocaleDateString()}</div>
                </div>
                
                {/* Bar */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPercentage}%` }}
                  transition={{ duration: 0.5, delay: (i * 0.5) / data.length }}
                  className="w-full bg-primary/40 hover:bg-primary rounded-t-md transition-colors relative overflow-hidden"
                >
                  <div className="absolute top-0 w-full h-1 bg-primary" />
                </motion.div>

                {/* X-Axis Label */}
                <div className="absolute -bottom-6 w-full text-center">
                  {showDate && (
                    <span className="text-[9px] text-foreground-subtle whitespace-nowrap">
                      {new Date(point.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
