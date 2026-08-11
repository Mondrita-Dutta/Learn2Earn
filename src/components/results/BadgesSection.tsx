import { motion } from "framer-motion"
import { Medal, Star, Trophy, Shield, Target, Award } from "lucide-react"
import type { Badge } from "@/lib/mock-results"

interface BadgesSectionProps {
  badges: Badge[]
}

export function BadgesSection({ badges }: BadgesSectionProps) {
  if (badges.length === 0) return null

  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case "star": return <Star className="w-6 h-6 text-warning" />
      case "trophy": return <Trophy className="w-6 h-6 text-primary" />
      case "shield": return <Shield className="w-6 h-6 text-success" />
      case "target": return <Target className="w-6 h-6 text-danger" />
      case "award": return <Award className="w-6 h-6 text-info" />
      default: return <Medal className="w-6 h-6 text-warning" />
    }
  }

  const unlockedBadges = badges.filter(b => b.isNewlyUnlocked)
  const progressBadges = badges.filter(b => !b.isNewlyUnlocked)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="space-y-6"
    >
      {/* Newly Unlocked */}
      {unlockedBadges.length > 0 && (
        <div className="bg-card border border-border-subtle rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-warning/5 blur-[50px] rounded-full pointer-events-none" />
          
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
              <Medal className="w-5 h-5 text-warning" />
            </div>
            <div>
              <h3 className="text-foreground font-bold tracking-tight">Badges Unlocked</h3>
              <span className="text-sm text-foreground-muted">Amazing achievement!</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
            {unlockedBadges.map((badge) => (
              <motion.div 
                key={badge.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.8 }}
                className="bg-warning/5 border border-warning/20 rounded-2xl p-4 flex items-start gap-4 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay pointer-events-none" />
                <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(var(--warning-rgb),0.3)]">
                  {getIcon(badge.icon)}
                </div>
                <div>
                  <h4 className="text-warning font-bold mb-1">{badge.name}</h4>
                  <p className="text-xs text-foreground-muted leading-relaxed">{badge.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Badge Progress */}
      {progressBadges.length > 0 && (
        <div className="bg-card border border-border-subtle rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center border border-border-strong">
              <Target className="w-5 h-5 text-foreground-muted" />
            </div>
            <div>
              <h3 className="text-foreground font-bold tracking-tight">Badge Progress</h3>
              <span className="text-sm text-foreground-muted">Keep going to unlock these</span>
            </div>
          </div>

          <div className="space-y-4">
            {progressBadges.map((badge) => (
              <div key={badge.id} className="bg-surface border border-border-subtle rounded-2xl p-4">
                <div className="flex items-start gap-4 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center shrink-0 grayscale opacity-50">
                    {getIcon(badge.icon)}
                  </div>
                  <div>
                    <h4 className="text-foreground font-medium mb-1">{badge.name}</h4>
                    <p className="text-xs text-foreground-muted">{badge.description}</p>
                  </div>
                </div>
                
                {badge.progress !== undefined && (
                  <div className="pl-14">
                    <div className="flex justify-between items-center text-xs mb-1">
                      <span className="text-primary font-medium">{badge.progressText}</span>
                      <span className="text-foreground-subtle">{badge.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-surface rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${badge.progress}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
