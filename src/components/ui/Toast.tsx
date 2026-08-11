import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from "lucide-react"
import { useToast } from "@/contexts/ToastContext"
import type { ToastType, ToastMessage } from "@/contexts/ToastContext"
import { useEffect } from "react"

const toastConfig: Record<ToastType, { icon: React.ReactNode; bg: string; border: string; iconColor: string }> = {
  success: {
    icon: <CheckCircle2 className="w-5 h-5" />,
    bg: "bg-success/10",
    border: "border-success/20",
    iconColor: "text-success",
  },
  error: {
    icon: <XCircle className="w-5 h-5" />,
    bg: "bg-danger/10",
    border: "border-danger/20",
    iconColor: "text-danger",
  },
  warning: {
    icon: <AlertTriangle className="w-5 h-5" />,
    bg: "bg-warning/10",
    border: "border-warning/20",
    iconColor: "text-warning",
  },
  info: {
    icon: <Info className="w-5 h-5" />,
    bg: "bg-primary/10",
    border: "border-primary/20",
    iconColor: "text-primary",
  }
}

function ToastItem({ toast }: { toast: ToastMessage }) {
  const { removeToast } = useToast()
  const config = toastConfig[toast.type]
  const duration = toast.duration ?? 5000

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        removeToast(toast.id)
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, toast.id, removeToast])

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-xl ${config.bg} ${config.border}`}
    >
      <div className={`mt-0.5 ${config.iconColor}`}>
        {config.icon}
      </div>
      <div className="flex-1 mr-4">
        <h4 className="text-sm font-semibold text-foreground">{toast.title}</h4>
        {toast.message && (
          <p className="text-sm text-foreground-muted mt-1 leading-relaxed">
            {toast.message}
          </p>
        )}
      </div>
      <button 
        onClick={() => removeToast(toast.id)}
        className="text-foreground-subtle hover:text-foreground transition-colors shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

export function ToastContainer() {
  const { toasts } = useToast()

  return (
    <div className="fixed bottom-0 right-0 z-50 p-6 md:p-8 flex flex-col gap-3 w-full sm:w-[400px] pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  )
}
