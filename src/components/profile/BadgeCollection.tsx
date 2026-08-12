import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import * as Icons from "lucide-react"
import { X, Lock } from "lucide-react"
import type { Badge, BadgeStatus } from "@/lib/mock-profile"

interface BadgeCollectionProps {
  badges: Badge[]
}

export function BadgeCollection({ badges }: BadgeCollectionProps) {
  const [activeTab, setActiveTab] = useState<BadgeStatus | "all">("all")
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null)

  const tabs: { id: BadgeStatus | "all", label: string }[] = [
    { id: "all", label: "All Badges" },
    { id: "earned", label: "Earned" },
    { id: "in_progress", label: "In Progress" },
    { id: "locked", label: "Locked" },
  ]

  const filteredBadges = activeTab === "all" 
    ? badges 
    : badges.filter(b => b.status === activeTab)

  const renderIcon = (iconName: string, className: string) => {
    // @ts-ignore - dynamic icon access
    const Icon = Icons[iconName] || Icons.Award
    return <Icon className={className} />
  }

  return (
    <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h3 className="text-lg font-bold text-foreground">Achievements</h3>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide w-full sm:w-auto -mx-6 px-6 sm:mx-0 sm:px-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium border transition-colors
                ${activeTab === tab.id 
                  ? "bg-teal-500/10 text-teal-400 border-teal-500/20" 
                  : "bg-surface text-foreground-muted border-border-strong hover:bg-surface-elevated hover:text-foreground"}
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredBadges.map((badge, idx) => {
          const isLocked = badge.status === "locked"
          const isInProgress = badge.status === "in_progress"
          
          return (
            <motion.button
              key={badge.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedBadge(badge)}
              className={`
                relative p-4 rounded-2xl border flex flex-col items-center justify-center text-center transition-all
                hover:-translate-y-1 hover:shadow-lg
                ${isLocked 
                  ? "bg-surface border-border-subtle opacity-60 grayscale hover:grayscale-0 hover:opacity-100" 
                  : "bg-surface border-border-strong hover:bg-surface-elevated hover:border-teal-500/50"}
              `}
            >
              <div className={`
                w-16 h-16 rounded-full flex items-center justify-center mb-3
                ${isLocked ? "bg-surface-elevated" : "bg-gradient-to-br from-teal-500/20 to-teal-500/5 shadow-[0_0_15px_rgba(20,184,166,0.2)]"}
              `}>
                {renderIcon(badge.icon, `w-8 h-8 ${isLocked ? 'text-foreground-subtle' : 'text-teal-400'}`)}
              </div>
              
              <h4 className="text-sm font-bold text-foreground mb-1 leading-tight">{badge.name}</h4>
              
              {isInProgress && badge.progress !== undefined && (
                <div className="w-full mt-2">
                  <div className="h-1.5 bg-surface-elevated rounded-full overflow-hidden">
                    <div className="h-full bg-teal-400 rounded-full" style={{ width: `${badge.progress}%` }} />
                  </div>
                  <div className="text-[10px] text-foreground-subtle mt-1">{badge.progress}%</div>
                </div>
              )}
              
              {isLocked && (
                <div className="absolute top-3 right-3 text-foreground-subtle">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              )}
            </motion.button>
          )
        })}
      </div>

      {filteredBadges.length === 0 && (
        <div className="text-center py-12 text-foreground-subtle text-sm">
          No badges found in this category.
        </div>
      )}

      {/* Badge Detail Modal */}
      <AnimatePresence>
        {selectedBadge && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBadge(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
            />
            <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-card border border-border-strong shadow-2xl rounded-3xl w-full max-w-sm overflow-hidden pointer-events-auto relative p-8 text-center"
              >
                <button
                  onClick={() => setSelectedBadge(null)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-xl bg-surface hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className={`
                  w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6
                  ${selectedBadge.status === 'locked' 
                    ? "bg-surface-elevated" 
                    : "bg-gradient-to-br from-teal-500/20 to-teal-500/5 shadow-[0_0_30px_rgba(20,184,166,0.2)]"}
                `}>
                  {renderIcon(selectedBadge.icon, `w-12 h-12 ${selectedBadge.status === 'locked' ? 'text-foreground-subtle' : 'text-teal-400'}`)}
                </div>

                <h2 className="text-2xl font-black text-foreground mb-2">{selectedBadge.name}</h2>
                <p className="text-foreground-muted mb-6">{selectedBadge.description}</p>

                <div className="bg-surface rounded-xl p-4 border border-border-subtle text-left mb-4">
                  <div className="text-xs font-medium text-foreground-subtle mb-1">Unlock Condition</div>
                  <div className="text-sm text-foreground">{selectedBadge.unlockCondition}</div>
                </div>

                {selectedBadge.status === "earned" && selectedBadge.earnedDate && (
                  <div className="text-xs text-success font-medium bg-success/10 py-2 rounded-lg border border-success/20">
                    Earned on {selectedBadge.earnedDate}
                  </div>
                )}

                {selectedBadge.status === "in_progress" && selectedBadge.progress !== undefined && (
                  <div>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-teal-400">Progress</span>
                      <span className="text-foreground-muted">{selectedBadge.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-surface-elevated rounded-full overflow-hidden">
                      <div className="h-full bg-teal-400 rounded-full" style={{ width: `${selectedBadge.progress}%` }} />
                    </div>
                  </div>
                )}
                
                {selectedBadge.status === "locked" && (
                  <div className="text-xs text-foreground-subtle font-medium bg-surface py-2 rounded-lg border border-border-subtle flex items-center justify-center gap-2">
                    <Lock className="w-3.5 h-3.5" />
                    Locked
                  </div>
                )}
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
