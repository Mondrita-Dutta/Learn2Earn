import type { ReactNode } from "react"

interface BadgeCardProps {
  icon: ReactNode
  title: string
  isLocked?: boolean
}

export function BadgeCard({ icon, title, isLocked = false }: BadgeCardProps) {
  return (
    <div className={`relative flex flex-col items-center justify-center p-4 bg-card border border-white/5 rounded-2xl group transition-all duration-300 ${isLocked ? 'opacity-50 grayscale' : 'hover:border-primary/30 hover:bg-white/5'}`}>
      <div className={`w-12 h-12 flex items-center justify-center rounded-xl mb-3 ${isLocked ? 'bg-white/5' : 'bg-primary/10 group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(109,93,246,0.3)]'}`}>
        {icon}
      </div>
      <span className="text-sm font-semibold text-center text-zinc-300">
        {title}
      </span>
      {isLocked && (
        <div className="absolute inset-0 backdrop-blur-[2px] rounded-2xl flex items-center justify-center">
        </div>
      )}
    </div>
  )
}
