import { motion } from "framer-motion"
import { 
  Target, Zap, Trophy, Coins, BrainCircuit, Activity,
  ArrowRight, Play, Award, CheckCircle2, Crown, Zap as ZapIcon, Shield
} from "lucide-react"
import { StatCard } from "@/components/ui/StatCard"
import { BadgeCard } from "@/components/ui/BadgeCard"
import { CircularProgress } from "@/components/ui/CircularProgress"
import { RightSidebar } from "@/components/dashboard/RightSidebar"

export function Dashboard() {
  const stats = [
    { title: "Current Level", value: "7", icon: <Target className="w-5 h-5" />, trend: "Next level at 25k XP", trendUp: true },
    { title: "Total XP", value: "22,450", icon: <Zap className="w-5 h-5 text-warning" />, trend: "+450 today", trendUp: true },
    { title: "Global Rank", value: "#142", icon: <Trophy className="w-5 h-5 text-primary" />, trend: "Up 12 spots", trendUp: true },
    { title: "XLM Earned", value: "450.00", icon: <Coins className="w-5 h-5 text-success" />, trend: "+25.00 this week", trendUp: true },
    { title: "Challenges", value: "48", icon: <BrainCircuit className="w-5 h-5 text-secondary-accent" />, trend: "3 this week", trendUp: true },
    { title: "Accuracy", value: "92%", icon: <Activity className="w-5 h-5 text-danger" />, trend: "-2% overall", trendUp: false },
  ]

  const quickActions = [
    { title: "Start Challenge", icon: <Play className="w-5 h-5" />, color: "bg-primary", textColor: "text-primary" },
    { title: "Leaderboard", icon: <Trophy className="w-5 h-5" />, color: "bg-warning", textColor: "text-warning" },
    { title: "Claim Rewards", icon: <Coins className="w-5 h-5" />, color: "bg-success", textColor: "text-success" },
    { title: "View Badges", icon: <Award className="w-5 h-5" />, color: "bg-secondary-accent", textColor: "text-secondary-accent" },
  ]

  const recentActivity = [
    { title: "Completed React Advanced Challenge", time: "2 hours ago", type: "success", detail: "Scored 95% (+15 XLM)" },
    { title: "Reached Level 7", time: "Yesterday", type: "info", detail: "Earned Level 7 Badge" },
    { title: "Earned 10 XLM", time: "2 days ago", type: "reward", detail: "Python Basics Challenge" },
    { title: "Started Learning Streak", time: "1 week ago", type: "neutral", detail: "7 days active" },
  ]

  const leaders = [
    { rank: 1, name: "Alex Chen", xp: "145,200", accuracy: "98%", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
    { rank: 2, name: "Sarah J.", xp: "132,450", accuracy: "96%", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
    { rank: 3, name: "David Kim", xp: "128,900", accuracy: "95%", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" },
    { rank: 4, name: "Elena R.", xp: "115,300", accuracy: "92%", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena" },
    { rank: 5, name: "You", xp: "22,450", accuracy: "92%", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" } // using same avatar for demo
  ]

  return (
    <div className="flex gap-6 h-full w-full">
      <div className="flex-1 flex flex-col gap-8 max-w-5xl mx-auto xl:mx-0">
        
        {/* Welcome & Quick Actions */}
        <section className="flex flex-col md:flex-row gap-6 items-stretch">
          <div className="flex-1 bg-gradient-to-br from-primary/20 to-secondary-accent/10 border border-primary/20 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
            <h2 className="text-3xl font-bold text-foreground mb-2 relative z-10">Welcome back, Alex 👋</h2>
            <p className="text-foreground-muted mb-6 relative z-10">You're in the top 15% of learners this week. Keep up the great work!</p>
            <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-zinc-200 transition-colors relative z-10">
              Resume Learning <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 md:w-80 flex-shrink-0">
            {quickActions.map((action) => (
              <motion.button
                key={action.title}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-card border border-border-subtle rounded-2xl p-4 flex flex-col items-center justify-center gap-3 hover:border-border-strong transition-colors group"
              >
                <div className={`w-10 h-10 rounded-full ${action.color}/10 flex items-center justify-center ${action.textColor} group-hover:scale-110 transition-transform`}>
                  {action.icon}
                </div>
                <span className="text-xs font-semibold text-foreground-muted text-center">{action.title}</span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Stat Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </section>

        {/* Split Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            
            {/* Recent Activity */}
            <div className="bg-card border border-border-subtle rounded-3xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-6">Recent Activity</h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-card bg-surface-elevated text-foreground-subtle shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      {activity.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-success" /> :
                       activity.type === 'reward' ? <Coins className="w-4 h-4 text-warning" /> :
                       <div className="w-2 h-2 bg-zinc-500 rounded-full" />}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl bg-surface border border-border-subtle group-hover:border-border-strong transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-sm text-foreground">{activity.title}</h4>
                      </div>
                      <p className="text-xs text-foreground-muted mb-2">{activity.detail}</p>
                      <time className="text-xs text-foreground-subtle font-medium">{activity.time}</time>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Leaderboard Widget */}
            <div className="bg-card border border-border-subtle rounded-3xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-foreground">Top Learners</h3>
                <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">View All</button>
              </div>
              <div className="space-y-4">
                {leaders.map((leader, i) => (
                  <div key={i} className={`flex items-center gap-4 p-3 rounded-xl transition-colors ${leader.name === 'You' ? 'bg-primary/10 border border-primary/20' : 'hover:bg-surface border border-transparent'}`}>
                    <div className="w-6 text-center font-bold text-foreground-subtle">{leader.rank}</div>
                    <img src={leader.avatar} alt="avatar" className="w-10 h-10 rounded-full bg-surface-elevated" />
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-foreground">{leader.name}</div>
                      <div className="text-xs text-foreground-subtle">{leader.accuracy} accuracy</div>
                    </div>
                    <div className="font-mono text-sm text-foreground-muted">{leader.xp} XP</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            
            {/* Progress Ring */}
            <div className="bg-card border border-border-subtle rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 blur-[50px] rounded-full pointer-events-none" />
              <h3 className="text-lg font-bold text-foreground mb-8 relative z-10">Journey to Level 8</h3>
              <div className="relative z-10 mb-8">
                <CircularProgress value={22450} max={25000} size={180} strokeWidth={12} />
              </div>
              <p className="text-foreground-muted text-sm relative z-10">
                You need <strong className="text-foreground">2,550 XP</strong> to reach Level 8.<br/>
                Complete 3 more advanced challenges to get there!
              </p>
            </div>

            {/* Badges Preview */}
            <div className="bg-card border border-border-subtle rounded-3xl p-6 flex-1">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-foreground">Your Badges</h3>
                <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">View All</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <BadgeCard title="First Win" icon={<Trophy className="w-6 h-6 text-warning" />} />
                <BadgeCard title="AI Explorer" icon={<BrainCircuit className="w-6 h-6 text-primary" />} />
                <BadgeCard title="Perfect Score" icon={<CheckCircle2 className="w-6 h-6 text-success" />} />
                <BadgeCard title="Fast Solver" icon={<ZapIcon className="w-6 h-6 text-secondary-accent" />} />
                <BadgeCard title="Top Performer" icon={<Crown className="w-6 h-6 text-warning" />} isLocked={true} />
                <BadgeCard title="Crypto Master" icon={<Shield className="w-6 h-6 text-foreground-muted" />} isLocked={true} />
              </div>
            </div>

          </div>

        </section>
      </div>

      {/* Desktop Right Sidebar */}
      <RightSidebar />
    </div>
  )
}
