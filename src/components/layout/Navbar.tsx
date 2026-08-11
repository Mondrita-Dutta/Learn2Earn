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
    <header className="fixed top-0 inset-x-0 z-50 glass border-b border-border-subtle">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
            <BrainCircuit className="w-5 h-5 text-primary" />
          </div>
          <span className="font-bold text-lg tracking-tight">Learn2Earn</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground-muted">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="hover:text-foreground transition-colors hover:glow"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <button className="text-sm font-medium text-foreground bg-surface hover:bg-surface-elevated px-4 py-2 rounded-full transition-colors border border-border-strong">
            Sign In
          </button>
          <Link to="/dashboard" className="text-sm font-medium text-white bg-primary hover:bg-primary/90 px-4 py-2 rounded-full transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)] hover:shadow-[0_0_30px_rgba(109,93,246,0.5)]">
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
          className="md:hidden absolute top-16 inset-x-0 bg-background/95 backdrop-blur-xl border-b border-border-subtle p-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-foreground-muted hover:text-foreground p-2 rounded-lg hover:bg-surface"
            >
              {link.name}
            </a>
          ))}
          <div className="h-px bg-surface-elevated my-2" />
          <div className="flex justify-between items-center px-2 py-1">
            <span className="text-sm font-medium text-foreground-muted">Theme</span>
            <ThemeToggle />
          </div>
          <button className="w-full text-sm font-medium text-foreground bg-surface hover:bg-surface-elevated px-4 py-3 rounded-xl transition-colors border border-border-strong">
            Sign In
          </button>
          <Link to="/dashboard" onClick={() => setIsOpen(false)} className="w-full text-center text-sm font-medium text-white bg-primary hover:bg-primary/90 px-4 py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)]">
            Connect Wallet
          </Link>
        </motion.div>
      )}
    </header>
  )
}
