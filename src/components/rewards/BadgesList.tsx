import { Medal, CheckCircle, Brain, Link, Target, Zap, BookOpen, Trophy, Flame } from "lucide-react"
import { motion } from "framer-motion"
import type { Badge } from "@/lib/mock-profile"

interface BadgesListProps {
  badges: Badge[]
}

const iconMap: Record<string, React.ElementType> = {
  CheckCircle,
  Brain,
  Link,
  Target,
  Zap,
  BookOpen,
  Trophy,
  Flame,
}

export function BadgesList({ badges }: BadgesListProps) {
  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <Medal className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-xl font-bold text-foreground">Your Badges</h3>
      </div>

      {badges.length === 0 ? (
        <div className="text-center py-12 px-4 border border-dashed border-border-strong rounded-2xl">
          <Medal className="w-12 h-12 text-foreground-subtle mx-auto mb-4" />
          <h4 className="text-foreground font-bold mb-2">No badges yet</h4>
          <p className="text-foreground-muted text-sm max-w-sm mx-auto">
            Complete challenges to start building your achievements and unlock badges.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {badges.map((badge, idx) => {
            const Icon = iconMap[badge.icon] || Medal
            const isEarned = badge.status === "earned"
            const isInProgress = badge.status === "in_progress"

            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`
                  relative p-5 rounded-2xl border transition-all duration-300
                  ${isEarned 
                    ? "bg-surface border-border-strong hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5" 
                    : isInProgress 
                      ? "bg-surface/50 border-border-subtle" 
                      : "bg-background border-border-subtle opacity-60 grayscale"
                  }
                `}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`
                    w-12 h-12 rounded-xl flex items-center justify-center
                    ${isEarned 
                      ? "bg-gradient-to-br from-primary/20 to-primary/5 text-primary shadow-[0_0_15px_rgba(var(--primary),0.2)]" 
                      : isInProgress
                        ? "bg-surface-elevated text-foreground-muted"
                        : "bg-surface text-foreground-subtle"
                    }
                  `}>
                    <Icon className="w-6 h-6" />
                  </div>
                  {isEarned && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-success/10 text-success rounded-full border border-success/20">
                      Unlocked
                    </span>
                  )}
                  {!isEarned && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-surface-elevated text-foreground-subtle rounded-full">
                      Locked
                    </span>
                  )}
                </div>

                <h4 className={`font-bold mb-1 ${isEarned ? "text-foreground" : "text-foreground-muted"}`}>
                  {badge.name}
                </h4>
                <p className="text-xs text-foreground-subtle mb-4 h-8 overflow-hidden text-ellipsis line-clamp-2">
                  {badge.description}
                </p>

                {isInProgress && badge.progress !== undefined && (
                  <div className="mt-auto">
                    <div className="flex justify-between text-[10px] font-bold text-foreground-muted mb-1.5 uppercase">
                      <span>Progress</span>
                      <span>{badge.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface-elevated rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${badge.progress}%` }}
                      />
                    </div>
                  </div>
                )}
                {!isInProgress && !isEarned && (
                  <div className="text-xs text-foreground-muted font-medium bg-surface-elevated px-3 py-1.5 rounded-lg border border-border-subtle">
                    {badge.unlockCondition}
                  </div>
                )}
                {isEarned && badge.earnedDate && (
                  <div className="text-xs text-foreground-subtle font-medium">
                    Earned on {new Date(badge.earnedDate).toLocaleDateString()}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
