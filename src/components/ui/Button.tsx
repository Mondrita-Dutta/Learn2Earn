import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "ai" | "success" | "outline" | "ghost" | "danger"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variants = {
      default: "bg-surface hover:bg-surface-elevated text-foreground border border-border-subtle shadow-sm",
      primary: "bg-gold text-[#17120F] hover:opacity-90 shadow-md",
      ai: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md",
      success: "bg-success text-success-foreground hover:bg-success/90 shadow-md",
      outline: "border border-border-strong text-foreground hover:bg-surface-elevated",
      ghost: "text-foreground-muted hover:text-foreground hover:bg-surface-elevated",
      danger: "bg-danger text-danger-foreground hover:bg-danger/90",
    }
    
    const sizes = {
      default: "h-11 px-6 py-2.5",
      sm: "h-9 px-4 text-xs rounded-lg",
      lg: "h-14 px-8 text-base rounded-2xl",
      icon: "h-11 w-11",
    }

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
