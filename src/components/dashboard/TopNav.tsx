import { Bell, Search, Menu, User, Settings, LogOut, CheckCircle2, Coins, Medal } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import { useToast } from "@/contexts/ToastContext"

interface TopNavProps {
  onMenuClick: () => void
}

const mockNotifications = [
  { id: 1, type: "success", title: "Challenge Completed", message: "You earned 120 XP in Advanced TypeScript.", time: "2m ago", icon: <CheckCircle2 className="w-4 h-4 text-success" /> },
  { id: 2, type: "reward", title: "Reward Pending", message: "50 XLM is pending blockchain verification.", time: "1h ago", icon: <Coins className="w-4 h-4 text-warning" /> },
  { id: 3, type: "badge", title: "Badge Unlocked", message: "You unlocked the 'Fast Learner' badge!", time: "2h ago", icon: <Medal className="w-4 h-4 text-primary" /> },
]

export function TopNav({ onMenuClick }: TopNavProps) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const { addToast } = useToast()
  const navigate = useNavigate()

  const navRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
        setShowProfile(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLogout = () => {
    setShowProfile(false)
    addToast({
      type: "info",
      title: "Signed out",
      message: "You have been securely signed out."
    })
    navigate("/")
  }

  return (
    <header className="h-16 border-b border-border-subtle bg-background/50 backdrop-blur-xl flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden w-10 h-10 -ml-2 flex items-center justify-center rounded-xl hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-foreground tracking-tight hidden sm:block">Dashboard</h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4" ref={navRef}>
        {/* Search */}
        <div className="relative hidden md:block mr-2">
          <Search className="w-4 h-4 text-foreground-subtle absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search challenges..."
            className="w-64 bg-surface border border-border-strong rounded-full pl-9 pr-4 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-foreground-subtle"
          />
        </div>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfile(false)
            }}
            className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors relative ${showNotifications ? 'bg-surface-elevated text-foreground' : 'text-foreground-muted hover:bg-surface-elevated hover:text-foreground'}`}
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border-2 border-background" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-80 bg-background border border-border-strong rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="p-4 border-b border-border-subtle flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Notifications</h3>
                  <button className="text-xs text-primary hover:text-primary/80 font-medium">Mark all as read</button>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {mockNotifications.map((notif) => (
                    <div key={notif.id} className="p-4 border-b border-border-subtle hover:bg-surface transition-colors cursor-pointer flex gap-3">
                      <div className="mt-0.5 shrink-0">
                        {notif.icon}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{notif.title}</p>
                        <p className="text-xs text-foreground-muted mt-0.5">{notif.message}</p>
                        <span className="text-[10px] text-foreground-subtle mt-1 block">{notif.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-surface-active text-center">
                  <button className="text-xs font-medium text-foreground-muted hover:text-foreground transition-colors">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="w-px h-6 bg-surface-elevated mx-1" />

        {/* Wallet Chip */}
        <div className="hidden sm:flex items-center gap-2 bg-surface border border-border-strong rounded-full px-3 py-1.5 text-sm font-medium">
          <span className="text-foreground-muted">450.00</span>
          <span className="text-warning">XLM</span>
        </div>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotifications(false)
            }}
            className={`w-8 h-8 rounded-full overflow-hidden border transition-colors ${showProfile ? 'border-primary' : 'border-border-strong hover:border-primary/50'}`}
          >
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" className="w-full h-full object-cover bg-surface-elevated" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-56 bg-background border border-border-strong rounded-2xl shadow-xl overflow-hidden"
              >
                <div className="p-4 border-b border-border-subtle">
                  <p className="font-semibold text-foreground truncate">Alex Morgan</p>
                  <p className="text-xs text-foreground-muted truncate">@alexm_learns</p>
                </div>
                <div className="p-2">
                  <Link 
                    to="/dashboard/profile"
                    onClick={() => setShowProfile(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-foreground-muted hover:text-foreground hover:bg-surface rounded-lg transition-colors"
                  >
                    <User className="w-4 h-4" />
                    My Profile
                  </Link>
                  <Link 
                    to="/dashboard/settings"
                    onClick={() => setShowProfile(false)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-foreground-muted hover:text-foreground hover:bg-surface rounded-lg transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </Link>
                </div>
                <div className="p-2 border-t border-border-subtle">
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-danger/10 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
