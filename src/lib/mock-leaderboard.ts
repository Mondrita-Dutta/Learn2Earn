export type LeaderboardPeriod = "Global" | "Weekly" | "Monthly"
export type LeaderboardMetric = "XP" | "Accuracy" | "XLM" | "Challenges"
export type RankMovement = "up" | "down" | "none"

export interface LeaderboardUser {
  id: string
  name: string
  username: string
  avatar: string
  rank: number
  previousRank: number
  rankMovement: RankMovement
  rankChangePositions: number
  xp: number
  accuracy: number
  challengesCompleted: number
  xlmEarned: number
  performanceRating: "Needs Improvement" | "Getting Started" | "Good" | "Excellent" | "Outstanding"
}

export interface UserPerformanceSummary {
  currentRank: number
  previousRank: number
  rankMovement: RankMovement
  rankChangePositions: number
  xp: number
  accuracy: number
  challengesCompleted: number
  xlmEarned: number
  bestTopic: string
  currentStreakDays: number
}

// Utility to generate deterministic random numbers
const seedRandom = (seed: number) => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

const mockNames = [
  "Alex Morgan", "Sarah Chen", "David Kumar", "Elena Rodriguez", "James Wilson",
  "Yuki Tanaka", "Michael Chang", "Emma Thompson", "Lucas Silva", "Aisha Patel",
  "Oliver Wright", "Sophia Lee", "Daniel Kim", "Isabella Garcia", "William Brown",
  "Mia Martinez", "Ethan Davis", "Ava White", "Alexander Moore", "Charlotte Taylor"
]

export function generateMockLeaderboard(
  period: LeaderboardPeriod,
  metric: LeaderboardMetric,
  searchQuery: string = "",
  topicFilter: string = "All Topics"
): LeaderboardUser[] {
  // Base seed on period to keep data consistent per period, but different across periods
  let seedBase = period === "Global" ? 100 : period === "Monthly" ? 200 : 300;
  
  let users: LeaderboardUser[] = mockNames.map((name, index) => {
    const seed = seedBase + index;
    const isCurrentUser = name === "Alex Morgan"; // Let's make Alex the current user occasionally or just randomly assign
    const accuracy = Math.floor(60 + seedRandom(seed + 1) * 40); // 60-99
    
    let rating: LeaderboardUser["performanceRating"] = "Needs Improvement";
    if (accuracy >= 95) rating = "Outstanding";
    else if (accuracy >= 80) rating = "Excellent";
    else if (accuracy >= 60) rating = "Good";
    else if (accuracy >= 40) rating = "Getting Started";

    // Simulate different ranges for different periods
    const multiplier = period === "Global" ? 10 : period === "Monthly" ? 4 : 1;
    const baseXP = Math.floor(500 + seedRandom(seed + 2) * 5000) * multiplier;
    const baseChallenges = Math.floor(10 + seedRandom(seed + 3) * 100) * multiplier;
    const baseXLM = Math.floor(20 + seedRandom(seed + 4) * 200) * multiplier;

    const rankChange = Math.floor(seedRandom(seed + 5) * 15) - 5; // -5 to +10
    const movement: RankMovement = rankChange > 0 ? "up" : rankChange < 0 ? "down" : "none";

    return {
      id: `user_${index}`,
      name,
      username: `@${name.toLowerCase().replace(" ", "")}`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(" ", "")}`,
      rank: 0, // will be set after sorting
      previousRank: 0, 
      rankMovement: movement,
      rankChangePositions: Math.abs(rankChange),
      xp: baseXP,
      accuracy,
      challengesCompleted: baseChallenges,
      xlmEarned: baseXLM,
      performanceRating: rating
    };
  });

  // Sort by the selected metric
  users.sort((a, b) => {
    switch (metric) {
      case "XP": return b.xp - a.xp;
      case "Accuracy": return b.accuracy - a.accuracy;
      case "XLM": return b.xlmEarned - a.xlmEarned;
      case "Challenges": return b.challengesCompleted - a.challengesCompleted;
      default: return b.xp - a.xp;
    }
  });

  // Assign ranks
  users = users.map((user, index) => ({
    ...user,
    rank: index + 1,
    previousRank: index + 1 + (user.rankMovement === "up" ? user.rankChangePositions : user.rankMovement === "down" ? -user.rankChangePositions : 0)
  }));

  // Apply search filter
  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase();
    users = users.filter(u => 
      u.name.toLowerCase().includes(lowerQuery) || 
      u.username.toLowerCase().includes(lowerQuery)
    );
  }

  // Topic filter simulation (just drops random users to simulate filtering)
  if (topicFilter !== "All Topics") {
    const topicSeed = topicFilter.length;
    users = users.filter((u, i) => seedRandom(topicSeed + i) > 0.4);
  }

  return users;
}

// Current User Mock Data
export const mockCurrentUserSummary: UserPerformanceSummary = {
  currentRank: 247,
  previousRank: 296,
  rankMovement: "up",
  rankChangePositions: 49,
  xp: 1240,
  accuracy: 82,
  challengesCompleted: 14,
  xlmEarned: 8,
  bestTopic: "Blockchain",
  currentStreakDays: 7
};

export const mockCurrentUserLeaderboard: LeaderboardUser = {
  id: "current_user",
  name: "You",
  username: "@you",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=You",
  rank: 247,
  previousRank: 296,
  rankMovement: "up",
  rankChangePositions: 49,
  xp: 1240,
  accuracy: 82,
  challengesCompleted: 14,
  xlmEarned: 8,
  performanceRating: "Excellent"
};
