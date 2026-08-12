import { Wallet, ArrowRight, Check, Copy, ArrowUpRight } from "lucide-react"
import type { WalletSummary } from "@/lib/mock-rewards"

interface WalletCardProps {
  wallet: WalletSummary
}

export function WalletCard({ wallet }: WalletCardProps) {
  const shortenAddress = (address: string) => {
    if (!address) return ""
    return `${address.slice(0, 5)}...${address.slice(-4)}`
  }

  return (
      <div className="bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20 rounded-3xl p-6 md:p-8 relative overflow-hidden h-full flex flex-col">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold/20 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="flex flex-col justify-between gap-6 relative z-10 h-full">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-gold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${wallet.isConnected ? 'bg-success animate-pulse' : 'bg-zinc-500'}`} />
                <span className="text-sm font-bold text-foreground">
                  {wallet.isConnected ? "Wallet Connected" : "Not Connected"}
                </span>
              </div>
              <div className="text-xs text-foreground-muted mt-0.5">{wallet.network}</div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-sm font-medium text-foreground-muted">Total XLM Earned</div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl md:text-5xl font-black text-foreground">{wallet.balance.toFixed(2)}</span>
              <span className="text-xl font-bold text-gold">XLM</span>
            </div>
            <div className="text-xs text-foreground-subtle pt-2">Earned from completed challenges</div>
          </div>
        </div>

        <div className="flex flex-col justify-end gap-3 min-w-[200px] mt-auto">
          {wallet.isConnected ? (
            <>
              <div className="bg-surface border border-border-strong rounded-xl p-3 flex items-center justify-between">
                <span className="text-xs text-foreground-muted font-medium">Address</span>
                <span className="font-mono text-sm text-foreground">{shortenAddress(wallet.address)}</span>
              </div>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-surface hover:bg-surface-elevated border border-border-subtle rounded-xl text-sm font-medium transition-colors">
                View reward history <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button className="w-full flex items-center justify-center gap-2 py-3 bg-gold hover:bg-gold/90 text-black rounded-xl text-sm font-bold transition-colors shadow-[0_0_20px_rgba(250,204,21,0.3)]">
              Connect Wallet <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
      
      {!wallet.isConnected && (
        <div className="mt-4 text-xs text-center text-foreground-muted relative z-10">
          Blockchain rewards will be available after wallet integration.
        </div>
      )}
    </div>
  )
}
