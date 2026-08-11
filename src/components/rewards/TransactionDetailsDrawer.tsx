import { motion, AnimatePresence } from "framer-motion"
import { X, ExternalLink, Activity, Coins, ShieldAlert, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import type { Transaction } from "@/lib/mock-rewards"

interface TransactionDetailsDrawerProps {
  isOpen: boolean
  onClose: () => void
  transaction: Transaction | null
}

export function TransactionDetailsDrawer({ isOpen, onClose, transaction }: TransactionDetailsDrawerProps) {
  if (!transaction) return null

  const getStatusDisplay = (status: Transaction["status"]) => {
    switch (status) {
      case "Completed":
        return <div className="flex items-center gap-1.5 text-success bg-success/10 px-3 py-1.5 rounded-lg border border-success/20 text-sm font-medium"><CheckCircle2 className="w-4 h-4" /> Completed</div>
      case "Pending":
        return <div className="flex items-center gap-1.5 text-warning bg-warning/10 px-3 py-1.5 rounded-lg border border-warning/20 text-sm font-medium"><Clock className="w-4 h-4" /> Pending</div>
      case "Failed":
        return <div className="flex items-center gap-1.5 text-danger bg-danger/10 px-3 py-1.5 rounded-lg border border-danger/20 text-sm font-medium"><AlertCircle className="w-4 h-4" /> Failed</div>
    }
  }

  const getTypeIcon = (type: Transaction["type"]) => {
    switch (type) {
      case "Reward": return <Coins className="w-6 h-6 text-success" />
      case "Entry Fee": return <Activity className="w-6 h-6 text-danger" />
      case "Refund": return <ShieldAlert className="w-6 h-6 text-info" />
    }
  }

  const getAmountColor = (type: Transaction["type"]) => {
    switch (type) {
      case "Reward": return "text-success"
      case "Entry Fee": return "text-danger"
      case "Refund": return "text-info"
    }
  }

  const formattedDate = new Date(transaction.date).toLocaleString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />
          
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-card border-l border-border-subtle z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-border-subtle">
              <h2 className="text-xl font-bold text-foreground">Transaction Details</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-xl bg-surface hover:bg-surface-elevated text-foreground-muted hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Header Amount */}
              <div className="flex flex-col items-center justify-center text-center space-y-4 pb-8 border-b border-border-subtle">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-surface-elevated border border-border-subtle`}>
                  {getTypeIcon(transaction.type)}
                </div>
                <div>
                  <div className={`text-4xl font-black ${getAmountColor(transaction.type)}`}>
                    {transaction.amount > 0 ? "+" : ""}{transaction.amount} XLM
                  </div>
                  <div className="text-sm font-medium text-foreground-muted mt-2">{transaction.type}</div>
                </div>
                {getStatusDisplay(transaction.status)}
              </div>

              {/* Details List */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Summary</h3>
                
                <div className="flex justify-between items-center p-3 bg-white/[0.02] rounded-xl border border-border-subtle">
                  <span className="text-sm text-foreground-muted">Challenge</span>
                  <span className="text-sm font-bold text-foreground">{transaction.challengeName}</span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-white/[0.02] rounded-xl border border-border-subtle">
                  <span className="text-sm text-foreground-muted">Date</span>
                  <span className="text-sm font-medium text-foreground">{formattedDate}</span>
                </div>

                <div className="flex justify-between items-center p-3 bg-white/[0.02] rounded-xl border border-border-subtle">
                  <span className="text-sm text-foreground-muted">Transaction ID</span>
                  <span className="text-sm font-mono text-foreground">{transaction.id}</span>
                </div>
              </div>

              {/* Blockchain Info */}
              <div className="space-y-4 pt-4 border-t border-border-subtle">
                <h3 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Blockchain Network</h3>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-foreground-subtle mb-1">Network</div>
                    <div className="text-sm font-medium text-foreground">Stellar Testnet</div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-foreground-subtle mb-1">Transaction Hash</div>
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-mono text-foreground-muted bg-surface-elevated px-3 py-2 rounded-lg border border-border-subtle flex-1 overflow-hidden text-ellipsis">
                        {transaction.txHash}
                      </div>
                    </div>
                  </div>
                </div>

                {transaction.status === "Completed" && transaction.txHash !== "Pending Stellar Integration" && (
                  <button className="w-full flex items-center justify-center gap-2 py-3 mt-4 bg-surface hover:bg-surface-elevated border border-border-subtle rounded-xl text-sm font-bold text-foreground transition-colors">
                    View on Stellar Expert <ExternalLink className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
