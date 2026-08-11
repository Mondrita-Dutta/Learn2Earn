import { Bell, Search, Sun, Menu } from "lucide-react"

interface TopNavProps {
  onMenuClick: () => void
}

export function TopNav({ onMenuClick }: TopNavProps) {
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

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-foreground-subtle absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search challenges..."
            className="w-64 bg-surface border border-border-strong rounded-full pl-9 pr-4 py-1.5 text-sm text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-foreground-subtle"
          />
        </div>

        {/* Theme Toggle */}
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors">
          <Sun className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full border-2 border-background" />
        </button>

        <div className="w-px h-6 bg-surface-elevated mx-2" />

        {/* Wallet Chip */}
        <div className="hidden sm:flex items-center gap-2 bg-surface border border-border-strong rounded-full px-3 py-1.5 text-sm font-medium">
          <span className="text-foreground-muted">450.00</span>
          <span className="text-warning">XLM</span>
        </div>

        {/* User Avatar */}
        <button className="w-8 h-8 rounded-full overflow-hidden border border-border-strong hover:border-primary/50 transition-colors">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" className="w-full h-full object-cover bg-surface-elevated" />
        </button>
      </div>
    </header>
  )
}
