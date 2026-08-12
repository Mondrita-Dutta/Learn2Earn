import { 
  Target, Zap, Trophy, Coins, BrainCircuit, Activity,
  ArrowRight, Play, Award, CheckCircle2, Crown, Zap as ZapIcon, Shield
} from "lucide-react"
import { StatCard } from "@/components/ui/StatCard"
import { BadgeCard } from "@/components/ui/BadgeCard"
import { CircularProgress } from "@/components/ui/CircularProgress"
import { RightSidebar } from "@/components/dashboard/RightSidebar"
import { Button } from "@/components/ui/Button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card"

export function Dashboard() {
  const stats = [
    { title: "Current Level", value: "7", icon: <Target className="w-5 h-5" />, trend: "Next level at 25k XP", trendUp: true },
    { title: "Total XP", value: "22,450", icon: <Zap className="w-5 h-5 text-warning" />, trend: "+450 today", trendUp: true },
    { title: "Global Rank", value: "#142", icon: <Trophy className="w-5 h-5 text-gold" />, trend: "Up 12 spots", trendUp: true },
    { title: "XLM Earned", value: "450.00", icon: <Coins className="w-5 h-5 text-gold" />, trend: "+25.00 this week", trendUp: true },
    { title: "Challenges", value: "48", icon: <BrainCircuit className="w-5 h-5 text-primary" />, trend: "3 this week", trendUp: true },
    { title: "Accuracy", value: "92%", icon: <Activity className="w-5 h-5 text-success" />, trend: "-2% overall", trendUp: false },
  ]

  const quickActions = [
    { title: "Start Challenge", icon: <Play className="w-5 h-5" />, color: "bg-primary/10", textColor: "text-primary" },
    { title: "Leaderboard", icon: <Trophy className="w-5 h-5" />, color: "bg-gold/10", textColor: "text-gold" },
    { title: "Claim Rewards", icon: <Coins className="w-5 h-5" />, color: "bg-gold/10", textColor: "text-gold" },
    { title: "View Badges", icon: <Award className="w-5 h-5" />, color: "bg-surface-elevated", textColor: "text-foreground-muted" },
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
    { rank: 5, name: "You", xp: "22,450", accuracy: "92%", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" }
  ]

  return (
    <div className="flex gap-8 h-full w-full max-w-[1600px] mx-auto py-8">
      <div className="flex-1 flex flex-col gap-10 xl:mx-0">
        
        {/* Welcome / Hero Panel */}
        <section>
          <Card variant="highlight" className="p-10 flex flex-col md:flex-row items-center justify-between gap-8 bg-surface border-border-subtle overflow-visible">
            <div className="flex-1 space-y-4 relative z-10">
              <h2 className="text-4xl font-bold text-foreground tracking-tight">Welcome back, Alex 👋</h2>
              <p className="text-foreground-muted text-lg max-w-xl leading-relaxed">
                Keep building your knowledge. Your next challenge is waiting. You're in the top 15% of learners this week.
              </p>
              <div className="pt-4">
                <Button variant="primary" size="lg" className="gap-2 text-base">
                  Resume Learning <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            <div className="hidden md:grid grid-cols-2 gap-4 w-full md:w-auto shrink-0 relative z-10">
              {quickActions.map((action) => (
                <button
                  key={action.title}
                  className="bg-background border border-border-subtle rounded-2xl p-5 flex flex-col items-center justify-center gap-3 hover:border-border-strong hover:bg-surface-elevated transition-colors group min-w-[140px]"
                >
                  <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center ${action.textColor} group-hover:scale-110 transition-transform shadow-sm`}>
                    {action.icon}
                  </div>
                  <span className="text-sm font-semibold text-foreground-subtle group-hover:text-foreground text-center transition-colors">{action.title}</span>
                </button>
              ))}
            </div>
          </Card>
        </section>

        {/* Mobile Quick Actions */}
        <section className="md:hidden grid grid-cols-2 gap-4">
           {quickActions.map((action) => (
            <button
              key={action.title}
              className="bg-card border border-border-subtle rounded-2xl p-4 flex flex-col items-center justify-center gap-3 hover:bg-surface-elevated transition-colors group"
            >
              <div className={`w-10 h-10 rounded-xl ${action.color} flex items-center justify-center ${action.textColor}`}>
                {action.icon}
              </div>
              <span className="text-xs font-semibold text-foreground-muted">{action.title}</span>
            </button>
          ))}
        </section>

        {/* Stat Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </section>

        {/* Main Content Split */}
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            
            {/* Recent Activity */}
            <Card variant="content">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {recentActivity.map((activity, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== recentActivity.length - 1 && (
                        <div className="absolute top-8 left-5 bottom-[-24px] w-px bg-border-subtle" />
                      )}
                      <div className="relative z-10 w-10 h-10 rounded-xl bg-surface border border-border-subtle flex items-center justify-center shrink-0">
                        {activity.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-success" /> :
                         activity.type === 'reward' ? <Coins className="w-5 h-5 text-gold" /> :
                         activity.type === 'info' ? <Trophy className="w-5 h-5 text-primary" /> :
                         <div className="w-2.5 h-2.5 bg-foreground-muted rounded-full" />}
                      </div>
                      <div className="flex-1 pb-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-sm text-foreground">{activity.title}</h4>
                          <time className="text-xs text-foreground-muted font-medium">{activity.time}</time>
                        </div>
                        <p className="text-sm text-foreground-subtle">{activity.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Leaderboard Widget */}
            <Card variant="content">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle>Top Learners</CardTitle>
                <Button variant="ghost" size="sm" className="h-8 text-primary">View All</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaders.map((leader, i) => (
                    <div key={i} className={`flex items-center gap-4 p-3 rounded-2xl transition-colors ${leader.name === 'You' ? 'bg-gold/5 border border-gold/20' : 'hover:bg-surface border border-transparent'}`}>
                      <div className="w-6 text-center font-bold text-foreground-subtle text-sm">#{leader.rank}</div>
                      <img src={leader.avatar} alt="avatar" className="w-10 h-10 rounded-xl bg-surface-elevated" />
                      <div className="flex-1">
                        <div className="font-semibold text-sm text-foreground">{leader.name}</div>
                        <div className="text-xs text-foreground-muted">{leader.accuracy} accuracy</div>
                      </div>
                      <div className="font-mono text-sm font-bold text-foreground">{leader.xp} XP</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8">
            
            {/* Progress Ring */}
            <Card variant="content" className="flex flex-col items-center justify-center text-center">
              <CardHeader>
                <CardTitle>Journey to Level 8</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="mb-8">
                  <CircularProgress value={22450} max={25000} size={200} strokeWidth={12} />
                </div>
                <p className="text-foreground-muted text-sm max-w-sm leading-relaxed">
                  You need <strong className="text-foreground font-semibold">2,550 XP</strong> to reach Level 8.<br/>
                  Complete 3 more advanced challenges to get there!
                </p>
                <Button variant="outline" className="mt-6 w-full">View All Milestones</Button>
              </CardContent>
            </Card>

            {/* Badges Preview */}
            <Card variant="content" className="flex-1">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle>Your Badges</CardTitle>
                <Button variant="ghost" size="sm" className="h-8 text-primary">View All</Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <BadgeCard title="First Win" icon={<Trophy className="w-6 h-6 text-gold" />} />
                  <BadgeCard title="AI Explorer" icon={<BrainCircuit className="w-6 h-6 text-primary" />} />
                  <BadgeCard title="Perfect Score" icon={<CheckCircle2 className="w-6 h-6 text-success" />} />
                  <BadgeCard title="Fast Solver" icon={<ZapIcon className="w-6 h-6 text-foreground-muted" />} />
                  <BadgeCard title="Top Performer" icon={<Crown className="w-6 h-6 text-gold" />} isLocked={true} />
                  <BadgeCard title="Crypto Master" icon={<Shield className="w-6 h-6 text-foreground-muted" />} isLocked={true} />
                </div>
              </CardContent>
            </Card>

          </div>

        </section>
      </div>

      {/* Desktop Right Sidebar */}
      <RightSidebar />
    </div>
  )
}
