import type { ReactNode } from "react"

interface BadgeCardProps {
  icon: ReactNode
  title: string
  isLocked?: boolean
}

export function BadgeCard({ icon, title, isLocked = false }: BadgeCardProps) {
  return (
    <div className={`relative flex flex-col items-center justify-center p-6 bg-card border border-border-subtle rounded-3xl group transition-all duration-300 shadow-sm ${isLocked ? 'opacity-50 grayscale' : 'hover:border-gold/30 hover:shadow-md'}`}>
      <div className={`w-14 h-14 flex items-center justify-center rounded-2xl mb-4 ${isLocked ? 'bg-surface' : 'bg-gold/10 text-gold group-hover:scale-110 transition-transform'}`}>
        {icon}
      </div>
      <span className="text-sm font-bold text-center text-foreground group-hover:text-gold transition-colors">
        {title}
      </span>
      {isLocked && (
        <div className="absolute inset-0 backdrop-blur-[1px] rounded-3xl flex items-center justify-center">
        </div>
      )}
    </div>
  )
}
