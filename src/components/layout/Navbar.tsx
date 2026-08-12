import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { BrainCircuit, Menu, X } from "lucide-react"
import { useState } from "react"
import { ThemeToggle } from "@/components/ui/ThemeToggle"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Challenges", href: "#challenges" },
    { name: "Leaderboard", href: "#leaderboard" },
    { name: "FAQ", href: "#faq" },
  ]

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/90 backdrop-blur-md">
      <div className="container mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2 group w-1/4">
          <div className="p-1.5 transition-colors">
            <BrainCircuit className="w-6 h-6 text-primary" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">Learn2Earn</span>
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center justify-center gap-8 w-1/2 text-sm font-medium text-foreground-muted">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center justify-end gap-6 w-1/4">
          <ThemeToggle />
          <button className="text-sm font-medium text-foreground hover:text-foreground-muted transition-colors">
            Sign In
          </button>
          <Link 
            to="/dashboard" 
            className="text-sm font-semibold bg-gold hover:opacity-90 text-[#17120F] px-5 py-2.5 rounded-full transition-all shadow-sm"
          >
            Connect Wallet
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-foreground-muted hover:text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 inset-x-0 bg-background/95 backdrop-blur-xl border-b border-border-subtle p-6 flex flex-col gap-5 shadow-xl"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-foreground-muted hover:text-foreground p-2 rounded-lg hover:bg-surface-elevated transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="h-px bg-border-subtle my-2" />
          <div className="flex justify-between items-center px-2 py-2">
            <span className="text-sm font-medium text-foreground-muted">Theme</span>
            <ThemeToggle />
          </div>
          <button className="w-full text-sm font-medium text-foreground bg-surface-elevated hover:bg-surface-highlight px-4 py-3 rounded-xl transition-colors">
            Sign In
          </button>
          <Link 
            to="/dashboard" 
            onClick={() => setIsOpen(false)} 
            className="w-full text-center text-sm font-semibold text-[#17120F] bg-gold hover:opacity-90 px-4 py-3 rounded-xl transition-all"
          >
            Connect Wallet
          </Link>
        </motion.div>
      )}
    </header>
  )
}
