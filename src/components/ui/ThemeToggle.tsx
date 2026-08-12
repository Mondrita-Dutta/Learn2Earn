import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/contexts/ThemeContext"
import { motion } from "framer-motion"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="relative flex items-center justify-between w-12 h-6 bg-surface-active rounded-full p-0.5 border border-border-subtle transition-colors hover:border-border-strong focus:outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background"
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      <div className="absolute inset-0 flex items-center justify-between px-1.5 pointer-events-none">
        <Sun className={`w-3 h-3 transition-colors duration-300 ${theme === "light" ? "text-primary" : "text-foreground-subtle"}`} />
        <Moon className={`w-3 h-3 transition-colors duration-300 ${theme === "dark" ? "text-primary" : "text-foreground-subtle"}`} />
      </div>
      
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="w-4 h-4 bg-background rounded-full shadow-sm border border-border-subtle z-10 flex items-center justify-center"
        style={{ marginLeft: theme === "dark" ? "auto" : "0" }}
      >
        {theme === "light" ? (
          <Sun className="w-2.5 h-2.5 text-primary" />
        ) : (
          <Moon className="w-2.5 h-2.5 text-primary" />
        )}
      </motion.div>
    </button>
  )
}
