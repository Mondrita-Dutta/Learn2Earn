import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Download, Activity, Coins, ShieldAlert, CheckCircle2, Clock, AlertCircle } from "lucide-react"
import type { Transaction, TransactionType } from "@/lib/mock-rewards"
import { TransactionDetailsDrawer } from "./TransactionDetailsDrawer"

interface TransactionHistoryProps {
  transactions: Transaction[]
}

export function TransactionHistory({ transactions }: TransactionHistoryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState<TransactionType | "All">("All")
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null)
  const [exportMessage, setExportMessage] = useState("")

  const tabs: { id: TransactionType | "All", label: string }[] = [
    { id: "All", label: "All" },
    { id: "Reward", label: "Rewards" },
    { id: "Entry Fee", label: "Entry Fees" },
    { id: "Refund", label: "Refunds" },
  ]

  const filteredTransactions = transactions.filter(tx => {
    const matchesTab = activeTab === "All" || tx.type === activeTab
    const matchesSearch = tx.challengeName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tx.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  const handleExport = () => {
    setExportMessage("Transaction export will be available with backend integration.")
    setTimeout(() => setExportMessage(""), 3000)
  }

  const getStatusDisplay = (status: Transaction["status"]) => {
    switch (status) {
      case "Completed":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-md border border-success/20"><CheckCircle2 className="w-3.5 h-3.5" /> Completed</span>
      case "Pending":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-orange-500 bg-orange-500/10 px-2 py-1 rounded-md border border-orange-500/20"><Clock className="w-3.5 h-3.5" /> Pending</span>
      case "Failed":
        return <span className="flex items-center gap-1.5 text-xs font-medium text-danger bg-danger/10 px-2 py-1 rounded-md border border-danger/20"><AlertCircle className="w-3.5 h-3.5" /> Failed</span>
    }
  }

  const getTypeDisplay = (type: Transaction["type"]) => {
    switch (type) {
      case "Reward":
        return <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center shrink-0"><Coins className="w-4 h-4 text-gold" /></div><span>Reward</span></div>
      case "Entry Fee":
        return <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center shrink-0 border border-border-strong"><Activity className="w-4 h-4 text-foreground-muted" /></div><span>Entry Fee</span></div>
      case "Refund":
        return <div className="flex items-center gap-2"><div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><ShieldAlert className="w-4 h-4 text-primary" /></div><span>Refund</span></div>
    }
  }

  return (
    <>
      <div className="bg-card border border-border-subtle rounded-3xl overflow-hidden">
        <div className="p-6 md:p-8 border-b border-border-subtle">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-bold text-foreground">Transaction History</h3>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-elevated border border-border-strong rounded-xl text-sm font-medium transition-colors"
              >
                <Download className="w-4 h-4" />
                Export CSV
              </button>
            </div>
          </div>

          <AnimatePresence>
            {exportMessage && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 text-sm font-medium text-primary bg-primary/10 px-4 py-2 rounded-xl border border-primary/20"
              >
                {exportMessage}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6 sm:mx-0 sm:px-0">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-colors
                    ${activeTab === tab.id 
                      ? "bg-white text-black" 
                      : "bg-surface text-foreground-muted hover:bg-surface-elevated hover:text-foreground"}
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative relative w-full sm:w-72 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-subtle" />
              <input 
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface border border-border-strong rounded-xl pl-10 pr-4 py-2 text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
        </div>

        {/* Desktop Table (Hidden on small screens) */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white/[0.02] text-foreground-muted">
              <tr>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Challenge</th>
                <th className="px-6 py-4 font-medium text-right">Amount</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredTransactions.map((tx) => (
                <tr 
                  key={tx.id}
                  onClick={() => setSelectedTx(tx)}
                  className="hover:bg-white/[0.02] transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    {getTypeDisplay(tx.type)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-foreground group-hover:text-foreground transition-colors">{tx.challengeName}</div>
                    <div className="text-xs text-foreground-subtle font-mono mt-0.5">{tx.id}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`font-black ${tx.amount > 0 ? 'text-gold' : 'text-foreground'}`}>
                      {tx.amount > 0 ? "+" : ""}{tx.amount} XLM
                    </span>
                  </td>
                  <td className="px-6 py-4 text-foreground-muted">
                    {new Date(tx.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusDisplay(tx.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards (Hidden on md+ screens) */}
        <div className="md:hidden divide-y divide-white/5">
          {filteredTransactions.map(tx => (
            <div 
              key={tx.id}
              onClick={() => setSelectedTx(tx)}
              className="p-4 hover:bg-white/[0.02] active:bg-white/[0.05] transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-3">
                {getTypeDisplay(tx.type)}
                <span className={`font-black ${tx.amount > 0 ? 'text-gold' : 'text-foreground'}`}>
                  {tx.amount > 0 ? "+" : ""}{tx.amount} XLM
                </span>
              </div>
              <div className="font-medium text-foreground mb-1">{tx.challengeName}</div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-foreground-subtle">{new Date(tx.date).toLocaleDateString()}</span>
                {getStatusDisplay(tx.status)}
              </div>
            </div>
          ))}
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-16 px-4">
            <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-foreground-subtle" />
            </div>
            <h4 className="text-foreground font-bold mb-1">No transactions found</h4>
            <p className="text-foreground-muted text-sm max-w-sm mx-auto">
              We couldn't find any transactions matching your current filters. Try adjusting your search query or tab selection.
            </p>
          </div>
        )}
      </div>

      <TransactionDetailsDrawer 
        isOpen={!!selectedTx}
        onClose={() => setSelectedTx(null)}
        transaction={selectedTx}
      />
    </>
  )
}
