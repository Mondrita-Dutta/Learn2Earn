import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  BrainCircuit,
  LayoutDashboard,
  Swords,
  Trophy,
  Coins,
  Medal,
  History,
  User,
  Settings,
  LogOut,
  X
} from "lucide-react"
import { ThemeToggle } from "@/components/ui/ThemeToggle"

interface SidebarProps {
  isOpen?: boolean
  onClose?: () => void
}

export function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const location = useLocation()

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" />, accent: "text-foreground" },
    { name: "AI Topic Challenges", href: "/dashboard/challenges", icon: <Swords className="w-5 h-5" />, accent: "text-primary" },
    { name: "Leaderboard", href: "/dashboard/leaderboard", icon: <Trophy className="w-5 h-5" />, accent: "text-gold" },
    { name: "Rewards", href: "/dashboard/rewards", icon: <Coins className="w-5 h-5" />, accent: "text-gold" },
    { name: "Badges", href: "/dashboard/badges", icon: <Medal className="w-5 h-5" />, accent: "text-yellow" },
    { name: "Quiz History", href: "/dashboard/history", icon: <History className="w-5 h-5" />, accent: "text-foreground" },
    { name: "Profile", href: "/dashboard/profile", icon: <User className="w-5 h-5" />, accent: "text-foreground" },
    { name: "Settings", href: "/dashboard/settings", icon: <Settings className="w-5 h-5" />, accent: "text-foreground" },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`
        w-64 h-screen border-r border-border-subtle bg-background lg:bg-background/90 backdrop-blur-xl flex flex-col 
        fixed left-0 top-0 z-50 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="h-20 flex items-center justify-between px-6 shrink-0">
          <Link to="/" onClick={onClose} className="flex items-center gap-2 group">
            <div className="p-1.5 transition-colors">
              <BrainCircuit className="w-6 h-6 text-primary" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-xl tracking-tight">Learn2Earn</span>
          </Link>
          <button 
            onClick={onClose}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-xl hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-2 px-4 flex flex-col gap-1.5">
        {navItems.map((item) => {
          const isActive = item.href === "/dashboard" 
            ? location.pathname === "/dashboard" 
            : location.pathname.startsWith(item.href)
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`relative px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-all group ${isActive ? 'bg-surface-elevated text-foreground' : 'text-foreground-muted hover:text-foreground hover:bg-surface'}`}
            >
              <div className={`relative z-10 transition-colors ${isActive ? item.accent : 'text-foreground-subtle group-hover:text-foreground-muted'}`}>
                {item.icon}
              </div>
              <span className={`relative z-10 transition-colors`}>
                {item.name}
              </span>
            </Link>
          )
        })}
      </nav>

      {/* Connected Wallet */}
      <div className="p-4 mb-4">
        <div className="bg-surface rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success opacity-80" />
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">Connected</span>
            </div>
            <ThemeToggle />
          </div>
          <div className="font-mono text-sm text-foreground-muted truncate">
            GB7R...4K9X
          </div>
          <button className="flex items-center gap-1.5 text-xs text-danger hover:text-danger-foreground transition-colors mt-2 font-medium w-max">
            <LogOut className="w-3.5 h-3.5" />
            Disconnect
          </button>
        </div>
      </div>
    </aside>
    </>
  )
}
