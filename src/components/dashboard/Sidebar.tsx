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
    { name: "Dashboard", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: "AI Topic Challenges", href: "/dashboard/challenges", icon: <Swords className="w-5 h-5" /> },
    { name: "Leaderboard", href: "/dashboard/leaderboard", icon: <Trophy className="w-5 h-5" /> },
    { name: "Rewards", href: "/dashboard/rewards", icon: <Coins className="w-5 h-5" /> },
    { name: "Badges", href: "/dashboard/badges", icon: <Medal className="w-5 h-5" /> },
    { name: "Quiz History", href: "/dashboard/history", icon: <History className="w-5 h-5" /> },
    { name: "Profile", href: "/dashboard/profile", icon: <User className="w-5 h-5" /> },
    { name: "Settings", href: "/dashboard/settings", icon: <Settings className="w-5 h-5" /> },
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
        w-64 h-screen border-r border-border-subtle bg-background/95 lg:bg-background/50 backdrop-blur-xl flex flex-col 
        fixed left-0 top-0 z-50 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-border-subtle shrink-0">
          <Link to="/" onClick={onClose} className="flex items-center gap-2 group">
            <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
              <BrainCircuit className="w-5 h-5 text-primary" />
            </div>
            <span className="font-bold text-lg tracking-tight">Learn2Earn</span>
          </Link>
          <button 
            onClick={onClose}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-xl hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = item.href === "/dashboard" 
            ? location.pathname === "/dashboard" 
            : location.pathname.startsWith(item.href)
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className="relative px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors group"
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className={`relative z-10 transition-colors ${isActive ? "text-primary" : "text-foreground-muted group-hover:text-foreground"}`}>
                {item.icon}
              </div>
              <span className={`relative z-10 transition-colors ${isActive ? "text-foreground" : "text-foreground-muted group-hover:text-foreground"}`}>
                {item.name}
              </span>
            </Link>
          )
        })}
      </nav>

      {/* Connected Wallet */}
      <div className="p-4 border-t border-border-subtle">
        <div className="bg-card border border-border-subtle p-4 rounded-xl flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-xs font-medium text-foreground-muted">Connected</span>
            </div>
            <ThemeToggle />
          </div>
          <div className="font-mono text-sm text-foreground-muted truncate">
            GB7R...4K9X
          </div>
          <button className="flex items-center gap-2 text-xs text-danger hover:text-danger/80 transition-colors mt-1 font-medium">
            <LogOut className="w-3 h-3" />
            Disconnect
          </button>
        </div>
      </div>
    </aside>
    </>
  )
}
