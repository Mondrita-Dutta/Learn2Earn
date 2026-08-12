import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Copy, Check, Edit2, Calendar, Trophy, Wallet } from "lucide-react"
import type { UserProfile } from "@/lib/mock-profile"
import { EditProfileModal, type EditProfileFormData } from "./EditProfileModal"

interface ProfileHeaderProps {
  user: UserProfile
}

export function ProfileHeader({ user: initialUser }: ProfileHeaderProps) {
  const [user, setUser] = useState<UserProfile>(initialUser)
  const [isCopied, setIsCopied] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(user.walletAddress)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const handleSaveProfile = (data: EditProfileFormData) => {
    setUser({ ...user, ...data })
    setIsEditModalOpen(false)
  }

  const shortenAddress = (address: string) => {
    if (!address) return ""
    return `${address.slice(0, 5)}...${address.slice(-6)}`
  }

  return (
    <>
      <div className="bg-card border border-border-subtle rounded-3xl p-6 md:p-8 relative overflow-hidden">
        {/* Background glow removed for premium look */}
        
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center relative z-10">
          
          {/* Avatar */}
          <div className="relative group shrink-0">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-teal-500/20 to-teal-500/5 p-1 border border-border-strong">
              <img 
                src={user.avatarUrl} 
                alt={user.displayName} 
                className="w-full h-full rounded-full object-cover bg-surface-elevated"
              />
            </div>
            {/* Level Badge Overlay */}
            <div className="absolute -bottom-2 -right-2 bg-surface border border-yellow-500/50 text-foreground font-bold text-xs px-2 py-1 rounded-lg shadow-[0_0_10px_rgba(250,204,21,0.2)]">
              Lvl {user.currentLevel}
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
              <div>
                <h1 className="text-2xl md:text-3xl font-black text-foreground truncate">{user.displayName}</h1>
                <p className="text-foreground-muted font-medium">{user.username}</p>
              </div>
              <button 
                onClick={() => setIsEditModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-elevated border border-border-strong hover:border-teal-500/50 rounded-xl text-sm font-medium transition-colors w-fit group"
              >
                <Edit2 className="w-4 h-4 text-foreground-muted group-hover:text-teal-400 transition-colors" />
                Edit Profile
              </button>
            </div>

            <p className="text-foreground-muted max-w-xl mb-4 leading-relaxed">
              {user.bio}
            </p>

            {/* Badges/Info Row */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="flex items-center gap-1.5 text-foreground-muted bg-surface px-3 py-1.5 rounded-lg border border-border-strong">
                <Calendar className="w-4 h-4" />
                {user.joinDate}
              </div>
              <div className="flex items-center gap-1.5 text-foreground-muted bg-surface px-3 py-1.5 rounded-lg border border-border-strong">
                <Trophy className="w-4 h-4 text-gold" />
                Global Rank #{user.globalRank}
              </div>
              <button 
                onClick={copyToClipboard}
                className="flex items-center gap-2 text-foreground-muted bg-surface hover:bg-surface-elevated px-3 py-1.5 rounded-lg border border-border-strong hover:border-gold/50 transition-colors group"
              >
                <Wallet className="w-4 h-4 text-gold" />
                <span className="font-mono">{shortenAddress(user.walletAddress)}</span>
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-success" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-foreground-subtle group-hover:text-gold transition-colors" />
                )}
              </button>
              
              <AnimatePresence>
                {isCopied && (
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-xs text-success font-medium"
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <EditProfileModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        initialData={{
          displayName: user.displayName,
          username: user.username,
          bio: user.bio
        }}
        onSave={handleSaveProfile}
      />
    </>
  )
}
