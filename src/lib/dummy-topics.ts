import { BrainCircuit, Code2, Database, Shield, Cloud, Server, Terminal, Layers, Globe } from "lucide-react"

export type Topic = {
  id: string
  name: string
  category: string
  description: string
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert"
  icon: any
  conceptCount: number
  skills: string[]
  timeEst: string
}

export const dummyTopics: Topic[] = [
  {
    id: "react",
    name: "React",
    category: "Web Development",
    description: "Master modern React including hooks, context, suspense, and concurrent mode.",
    difficulty: "Intermediate",
    icon: Globe,
    conceptCount: 450,
    skills: ["Hooks", "State Management", "Performance Optimization"],
    timeEst: "10-15 mins"
  },
  {
    id: "ai",
    name: "Artificial Intelligence",
    category: "AI",
    description: "Core AI concepts, algorithms, heuristics, and search techniques.",
    difficulty: "Advanced",
    icon: BrainCircuit,
    conceptCount: 850,
    skills: ["Search Algorithms", "Heuristics", "Game Theory"],
    timeEst: "15-20 mins"
  },
  {
    id: "python",
    name: "Python",
    category: "Programming",
    description: "Advanced Python programming, decorators, generators, and OOP.",
    difficulty: "Beginner",
    icon: Code2,
    conceptCount: 320,
    skills: ["Data Structures", "OOP", "Decorators"],
    timeEst: "5-10 mins"
  },
  {
    id: "blockchain",
    name: "Blockchain Fundamentals",
    category: "Blockchain",
    description: "Cryptography, consensus mechanisms, and decentralized networks.",
    difficulty: "Advanced",
    icon: Layers,
    conceptCount: 210,
    skills: ["Cryptography", "Consensus", "P2P Networks"],
    timeEst: "15-20 mins"
  },
  {
    id: "cyber",
    name: "Cyber Security",
    category: "Cyber Security",
    description: "Network security, cryptography, penetration testing concepts.",
    difficulty: "Expert",
    icon: Shield,
    conceptCount: 540,
    skills: ["Network Security", "Cryptography", "Risk Assessment"],
    timeEst: "20-25 mins"
  },
  {
    id: "aws",
    name: "AWS Cloud",
    category: "Cloud",
    description: "Amazon Web Services infrastructure, EC2, S3, and serverless.",
    difficulty: "Intermediate",
    icon: Cloud,
    conceptCount: 600,
    skills: ["EC2", "S3", "Lambda", "IAM"],
    timeEst: "10-15 mins"
  },
  {
    id: "docker",
    name: "Docker",
    category: "DevOps",
    description: "Containerization, Dockerfiles, volumes, and networks.",
    difficulty: "Intermediate",
    icon: Server,
    conceptCount: 180,
    skills: ["Containers", "Images", "Docker Compose"],
    timeEst: "10-15 mins"
  },
  {
    id: "linux",
    name: "Linux Administration",
    category: "Operating Systems",
    description: "Command line, permissions, processes, and bash scripting.",
    difficulty: "Beginner",
    icon: Terminal,
    conceptCount: 290,
    skills: ["CLI", "Permissions", "Bash"],
    timeEst: "5-10 mins"
  },
  {
    id: "sql",
    name: "DBMS & SQL",
    category: "Data Science",
    description: "Relational databases, complex queries, indexing, and normalization.",
    difficulty: "Intermediate",
    icon: Database,
    conceptCount: 350,
    skills: ["SQL", "Normalization", "Indexing"],
    timeEst: "10-15 mins"
  }
]
