export interface RewardSummary {
  totalXlmEarned: number
  totalEntryFees: number
  netXlmEarned: number
  highestSingleReward: number
  averageReward: number
  challengesRewarded: number
}

export interface WalletSummary {
  isConnected: boolean
  address: string
  network: string
  balance: number
}

export type TransactionType = "Reward" | "Entry Fee" | "Refund"
export type TransactionStatus = "Completed" | "Pending" | "Failed"

export interface Transaction {
  id: string
  type: TransactionType
  challengeName: string
  amount: number
  date: string
  status: TransactionStatus
  txHash: string
}

export interface RewardBreakdownItem {
  difficulty: "Easy" | "Medium" | "Hard"
  challengesCompleted: number
  averageScore: number
  totalXlmEarned: number
  maximumPossible: number
}

export interface ChartDataPoint {
  date: string
  amount: number
}

// Reward Limits Rules
export const REWARD_LIMITS = {
  Easy: 10,
  Medium: 15,
  Hard: 20
}

export const mockRewardSummary: RewardSummary = {
  totalXlmEarned: 450.00,
  totalEntryFees: 60.00,
  netXlmEarned: 390.00,
  highestSingleReward: 20.00,
  averageReward: 10.70,
  challengesRewarded: 42
}

export const mockWalletSummary: WalletSummary = {
  isConnected: true,
  address: "GB7RUGI7XHYO4H7Y5Z6OHTXG4J5T4V4Z2E2Q",
  network: "Stellar Testnet",
  balance: 1250.50
}

export const mockRewardBreakdown: RewardBreakdownItem[] = [
  { difficulty: "Easy", challengesCompleted: 20, averageScore: 95, totalXlmEarned: 180, maximumPossible: 200 },
  { difficulty: "Medium", challengesCompleted: 15, averageScore: 85, totalXlmEarned: 190, maximumPossible: 225 },
  { difficulty: "Hard", challengesCompleted: 7, averageScore: 78, totalXlmEarned: 80, maximumPossible: 140 },
]

export const mockTransactions: Transaction[] = [
  { id: "tx_1", type: "Reward", challengeName: "React Fundamentals", amount: 12, date: "2023-10-24T14:30:00Z", status: "Pending", txHash: "Pending Stellar Integration" },
  { id: "tx_2", type: "Entry Fee", challengeName: "React Fundamentals", amount: -2, date: "2023-10-24T14:05:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
  { id: "tx_3", type: "Reward", challengeName: "Smart Contracts", amount: 20, date: "2023-10-23T10:15:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
  { id: "tx_4", type: "Entry Fee", challengeName: "Smart Contracts", amount: -5, date: "2023-10-23T09:40:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
  { id: "tx_5", type: "Reward", challengeName: "Python Basics", amount: 8, date: "2023-10-22T16:20:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
  { id: "tx_6", type: "Entry Fee", challengeName: "Python Basics", amount: -1, date: "2023-10-22T16:00:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
  { id: "tx_7", type: "Entry Fee", challengeName: "Docker & CI/CD", amount: -3, date: "2023-10-21T11:00:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
  { id: "tx_8", type: "Refund", challengeName: "Server Outage - Docker", amount: 3, date: "2023-10-21T12:00:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
  { id: "tx_9", type: "Reward", challengeName: "Machine Learning Concepts", amount: 15, date: "2023-10-18T09:30:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
  { id: "tx_10", type: "Entry Fee", challengeName: "Machine Learning Concepts", amount: -5, date: "2023-10-18T09:00:00Z", status: "Completed", txHash: "Pending Stellar Integration" },
]

export const generateMockChartData = (days: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = []
  const now = new Date()
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    // Generate some random looking data that trends upwards slightly
    const randomAmount = Math.max(0, Math.floor(Math.random() * 25) - 5) 
    
    data.push({
      date: date.toISOString().split('T')[0],
      amount: randomAmount
    })
  }
  
  return data
}
