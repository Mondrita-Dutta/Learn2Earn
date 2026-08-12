import { motion } from "framer-motion"

export function LoadingSkeleton({ count = 1, className = "" }: { count?: number, className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`space-y-4 ${className}`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-24 bg-surface rounded-2xl animate-pulse" />
      ))}
    </motion.div>
  )
}

export function ProfileHeaderSkeleton() {
  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8 relative overflow-hidden animate-pulse">
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-surface-elevated shrink-0" />
        <div className="flex-1 space-y-4 w-full">
          <div className="h-8 bg-surface-elevated rounded w-1/3" />
          <div className="h-4 bg-surface-elevated rounded w-1/4" />
          <div className="h-4 bg-surface-elevated rounded w-2/3" />
          <div className="flex gap-2 pt-2">
            <div className="h-6 bg-surface-elevated rounded-full w-24" />
            <div className="h-6 bg-surface-elevated rounded-full w-32" />
          </div>
        </div>
        <div className={`
          absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite]
          bg-gradient-to-r from-transparent via-foreground/5 to-transparent
        `} />
      </div>
    </div>
  )
}

export function StatsGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="bg-card border border-border-subtle rounded-3xl p-6 animate-pulse h-32" />
      ))}
    </div>
  )
}
