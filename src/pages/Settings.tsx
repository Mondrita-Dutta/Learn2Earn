import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Monitor, Moon, Sun, 
  User, Bell, Shield, 
  GraduationCap, AlertTriangle,
  LogOut, Trash2, RefreshCw
} from "lucide-react"
import { useTheme } from "@/contexts/ThemeContext"
import { useToast } from "@/contexts/ToastContext"
import { ConfirmationModal } from "@/components/ui/ConfirmationModal"

export function Settings() {
  const [activeTab, setActiveTab] = useState("appearance")
  const { theme, setTheme } = useTheme()
  const { addToast } = useToast()

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showResetModal, setShowResetModal] = useState(false)

  const tabs = [
    { id: "appearance", label: "Appearance", icon: <Monitor className="w-4 h-4" /> },
    { id: "account", label: "Account", icon: <User className="w-4 h-4" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" /> },
    { id: "privacy", label: "Privacy", icon: <Shield className="w-4 h-4" /> },
    { id: "learning", label: "Learning", icon: <GraduationCap className="w-4 h-4" /> },
    { id: "danger", label: "Danger Zone", icon: <AlertTriangle className="w-4 h-4" /> },
  ]

  const handleSave = () => {
    addToast({
      type: "success",
      title: "Settings Saved",
      message: "Your preferences have been updated."
    })
  }

  const handleDelete = () => {
    setShowDeleteModal(false)
    addToast({
      type: "info",
      title: "Account Deletion",
      message: "This is a frontend demo. Backend deletion is not yet implemented."
    })
  }

  const handleReset = () => {
    setShowResetModal(false)
    addToast({
      type: "success",
      title: "Local Data Reset",
      message: "Frontend cache has been cleared."
    })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground tracking-tight">Settings</h1>
        <p className="text-foreground-muted mt-2">Manage your account preferences and application settings.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 shrink-0 flex flex-col gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === tab.id 
                  ? tab.id === "danger" 
                    ? "bg-danger/10 text-danger" 
                    : "bg-primary/10 text-primary"
                  : tab.id === "danger"
                    ? "text-danger hover:bg-danger/5"
                    : "text-foreground-muted hover:text-foreground hover:bg-surface"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-card border border-border-subtle rounded-2xl p-6 md:p-8"
            >
              {activeTab === "appearance" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Theme Settings</h2>
                    <p className="text-sm text-foreground-muted mt-1">Customize how the application looks on your device.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button 
                      onClick={() => setTheme("light")}
                      className={`flex flex-col items-center justify-center gap-4 p-6 rounded-xl border-2 transition-all ${theme === "light" ? "border-primary bg-primary/5" : "border-border-strong hover:border-primary/50"}`}
                    >
                      <Sun className={`w-8 h-8 ${theme === "light" ? "text-primary" : "text-foreground-muted"}`} />
                      <span className="font-medium text-foreground">Light Mode</span>
                    </button>
                    <button 
                      onClick={() => setTheme("dark")}
                      className={`flex flex-col items-center justify-center gap-4 p-6 rounded-xl border-2 transition-all ${theme === "dark" ? "border-primary bg-primary/5" : "border-border-strong hover:border-primary/50"}`}
                    >
                      <Moon className={`w-8 h-8 ${theme === "dark" ? "text-primary" : "text-foreground-muted"}`} />
                      <span className="font-medium text-foreground">Dark Mode</span>
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "account" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Account Details</h2>
                    <p className="text-sm text-foreground-muted mt-1">Update your personal information.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Display Name</label>
                      <input type="text" defaultValue="Alex Morgan" className="w-full bg-surface border border-border-strong rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Username</label>
                      <input type="text" defaultValue="@alexm_learns" className="w-full bg-surface border border-border-strong rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Email Address</label>
                      <input type="email" placeholder="example@email.com" className="w-full bg-surface border border-border-strong rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Connected Wallet</label>
                      <input type="text" disabled defaultValue="GB7R...4K9X" className="w-full bg-surface-active border border-border-subtle rounded-xl px-4 py-2 text-sm text-foreground-muted cursor-not-allowed" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border-subtle flex justify-end">
                    <button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl text-sm font-medium transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)]">Save Changes</button>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Notification Preferences</h2>
                    <p className="text-sm text-foreground-muted mt-1">Choose what alerts you want to receive.</p>
                  </div>
                  <div className="space-y-4">
                    {["Challenge Completed", "Reward Received", "Leaderboard Changes", "Badge Unlocked", "Weekly Summary"].map((item) => (
                      <div key={item} className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border-subtle">
                        <div>
                          <p className="font-medium text-sm text-foreground">{item}</p>
                          <p className="text-xs text-foreground-muted mt-0.5">Receive an alert when this event occurs.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked className="sr-only peer" />
                          <div className="w-11 h-6 bg-surface-elevated border border-border-strong rounded-full peer peer-checked:bg-primary peer-checked:border-primary peer-focus:ring-4 peer-focus:ring-primary/20 transition-all after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-border-subtle flex justify-end">
                    <button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl text-sm font-medium transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)]">Save Changes</button>
                  </div>
                </div>
              )}

              {activeTab === "privacy" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Privacy Settings</h2>
                    <p className="text-sm text-foreground-muted mt-1">Control who can see your progress.</p>
                  </div>
                  <div className="space-y-4">
                    {["Profile Visibility", "Leaderboard Visibility", "Show Achievement Badges", "Show XLM Earnings"].map((item) => (
                      <div key={item} className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border-subtle">
                        <div>
                          <p className="font-medium text-sm text-foreground">{item}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked className="sr-only peer" />
                          <div className="w-11 h-6 bg-surface-elevated border border-border-strong rounded-full peer peer-checked:bg-primary peer-checked:border-primary peer-focus:ring-4 peer-focus:ring-primary/20 transition-all after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-border-subtle flex justify-end">
                    <button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl text-sm font-medium transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)]">Save Changes</button>
                  </div>
                </div>
              )}

              {activeTab === "learning" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">Learning Preferences</h2>
                    <p className="text-sm text-foreground-muted mt-1">Tailor the challenges to your goals.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Preferred Difficulty</label>
                      <select className="w-full bg-surface border border-border-strong rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Expert</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium text-foreground">Daily Goal (Challenges)</label>
                      <input type="number" defaultValue={3} min={1} max={10} className="w-full bg-surface border border-border-strong rounded-xl px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border-subtle flex justify-end">
                    <button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl text-sm font-medium transition-all shadow-[0_0_20px_rgba(109,93,246,0.3)]">Save Changes</button>
                  </div>
                </div>
              )}

              {activeTab === "danger" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-danger">Danger Zone</h2>
                    <p className="text-sm text-foreground-muted mt-1">Irreversible actions for your account.</p>
                  </div>
                  
                  <div className="border border-danger/20 bg-danger/5 rounded-2xl overflow-hidden divide-y divide-danger/10">
                    <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-foreground flex items-center gap-2">
                          <RefreshCw className="w-4 h-4 text-warning" />
                          Reset Local Data
                        </h3>
                        <p className="text-sm text-foreground-muted mt-1">Clear your local progress, history, and cached data.</p>
                      </div>
                      <button 
                        onClick={() => setShowResetModal(true)}
                        className="bg-surface border border-border-strong hover:bg-warning/10 hover:border-warning/50 hover:text-warning text-foreground px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                      >
                        Reset Data
                      </button>
                    </div>

                    <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-foreground flex items-center gap-2">
                          <LogOut className="w-4 h-4 text-foreground" />
                          Sign Out of All Devices
                        </h3>
                        <p className="text-sm text-foreground-muted mt-1">Revoke access from all active sessions.</p>
                      </div>
                      <button className="bg-surface border border-border-strong hover:bg-surface-elevated text-foreground px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0">
                        Sign Out
                      </button>
                    </div>

                    <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-danger flex items-center gap-2">
                          <Trash2 className="w-4 h-4 text-danger" />
                          Delete Account
                        </h3>
                        <p className="text-sm text-foreground-muted mt-1">Permanently remove your account and all data. This cannot be undone.</p>
                      </div>
                      <button 
                        onClick={() => setShowDeleteModal(true)}
                        className="bg-danger hover:bg-danger/90 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                      >
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        title="Delete Account?"
        description="Are you sure you want to permanently delete your account? This is currently a frontend demo action, but in production, this will erase all your progress, rewards, and history forever."
        confirmText="Yes, delete account"
        cancelText="Cancel"
      />

      <ConfirmationModal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        onConfirm={handleReset}
        title="Reset Local Data?"
        description="This will clear your local frontend cache, including themes and mocked states."
        confirmText="Reset Data"
        cancelText="Cancel"
      />
    </div>
  )
}
