export interface UserProfile {
  id: string
  displayName: string
  username: string
  bio: string
  avatarUrl: string
  walletAddress: string
  joinDate: string
  currentLevel: number
  globalRank: number
}

export interface ProfileStats {
  challengesCompleted: number
  averageAccuracy: number // 0-100
  totalXp: number
  totalXlmEarned: number
  currentStreak: number
  bestStreak: number
  badgesEarned: number
  globalRank: number
  xpToNextLevel: number
  currentLevelXpProgress: number // 0-100 percentage
  totalLearningTimeHours: number
}

export interface TopicPerformance {
  topicId: string
  topicName: string
  accuracy: number // 0-100
  challengesCompleted: number
}

export type BadgeStatus = "earned" | "in_progress" | "locked"

export interface Badge {
  id: string
  name: string
  description: string
  icon: string // map to lucide icon name or type later
  status: BadgeStatus
  unlockCondition: string
  progress?: number // 0-100 for in_progress
  earnedDate?: string
}

export interface QuizHistoryItem {
  id: string
  date: string
  topic: string
  difficulty: "Easy" | "Medium" | "Hard"
  questionsCount: number
  score: number // percentage
  accuracy: number // percentage
  xpEarned: number
  xlmEarned: number
  status: "Completed" | "In Progress" | "Failed"
}

export const mockUserProfile: UserProfile = {
  id: "usr_12345",
  displayName: "Alex Developer",
  username: "@alexdev",
  bio: "Passionate about Web3 and AI. Always learning something new.",
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  walletAddress: "GB7RUGI7XHYO4H7Y5Z6OHTXG4J5T4V4Z2E2Q",
  joinDate: "Joined March 2023",
  currentLevel: 12,
  globalRank: 247
}

export const mockProfileStats: ProfileStats = {
  challengesCompleted: 42,
  averageAccuracy: 88,
  totalXp: 12450,
  totalXlmEarned: 350.5,
  currentStreak: 7,
  bestStreak: 14,
  badgesEarned: 8,
  globalRank: 247,
  xpToNextLevel: 550,
  currentLevelXpProgress: 72,
  totalLearningTimeHours: 24.5
}

export const mockTopicPerformances: TopicPerformance[] = [
  { topicId: "ai", topicName: "Artificial Intelligence", accuracy: 82, challengesCompleted: 8 },
  { topicId: "frontend", topicName: "Frontend", accuracy: 91, challengesCompleted: 12 },
  { topicId: "backend", topicName: "Backend", accuracy: 76, challengesCompleted: 6 },
  { topicId: "blockchain", topicName: "Blockchain", accuracy: 88, challengesCompleted: 10 },
  { topicId: "dsa", topicName: "DSA", accuracy: 71, challengesCompleted: 4 },
  { topicId: "cybersecurity", topicName: "Cybersecurity", accuracy: 84, challengesCompleted: 2 },
]

export const mockBadges: Badge[] = [
  { id: "b1", name: "First Challenge", description: "Completed your first learning challenge.", icon: "CheckCircle", status: "earned", unlockCondition: "Complete 1 challenge", earnedDate: "2023-03-15" },
  { id: "b2", name: "AI Explorer", description: "Successfully completed 5 AI challenges.", icon: "Brain", status: "earned", unlockCondition: "Complete 5 AI challenges", earnedDate: "2023-04-10" },
  { id: "b3", name: "Blockchain Master", description: "Achieved 90%+ accuracy in Blockchain topics.", icon: "Link", status: "in_progress", unlockCondition: "Score 90% or higher in 10 Blockchain challenges", progress: 60 },
  { id: "b4", name: "Perfect Score", description: "Got 100% on a Hard difficulty challenge.", icon: "Target", status: "earned", unlockCondition: "100% on Hard challenge", earnedDate: "2023-05-22" },
  { id: "b5", name: "Fast Solver", description: "Completed a challenge in under 2 minutes.", icon: "Zap", status: "earned", unlockCondition: "Finish challenge < 2 mins", earnedDate: "2023-06-01" },
  { id: "b6", name: "Topic Master", description: "Complete all challenges in a single topic.", icon: "BookOpen", status: "in_progress", unlockCondition: "100% completion of any topic", progress: 85 },
  { id: "b7", name: "Top Performer", description: "Reach Top 100 on the Global Leaderboard.", icon: "Trophy", status: "locked", unlockCondition: "Reach Global Rank #100" },
  { id: "b8", name: "Consistent Learner", description: "Maintain a 30-day learning streak.", icon: "Flame", status: "locked", unlockCondition: "30 day streak" },
]

export const mockQuizHistory: QuizHistoryItem[] = [
  { id: "qh_1", date: "Today", topic: "React Fundamentals", difficulty: "Medium", questionsCount: 10, score: 90, accuracy: 90, xpEarned: 250, xlmEarned: 12, status: "Completed" },
  { id: "qh_2", date: "Yesterday", topic: "Smart Contracts", difficulty: "Hard", questionsCount: 15, score: 100, accuracy: 100, xpEarned: 500, xlmEarned: 20, status: "Completed" },
  { id: "qh_3", date: "2 days ago", topic: "Python Basics", difficulty: "Easy", questionsCount: 5, score: 80, accuracy: 80, xpEarned: 100, xlmEarned: 8, status: "Completed" },
  { id: "qh_4", date: "3 days ago", topic: "Docker & CI/CD", difficulty: "Medium", questionsCount: 10, score: 40, accuracy: 40, xpEarned: 50, xlmEarned: 0, status: "Failed" },
  { id: "qh_5", date: "1 week ago", topic: "Machine Learning Concepts", difficulty: "Hard", questionsCount: 15, score: 75, accuracy: 75, xpEarned: 300, xlmEarned: 15, status: "Completed" },
]
