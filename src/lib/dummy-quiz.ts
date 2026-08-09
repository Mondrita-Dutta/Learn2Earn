export type QuestionType = "mcq" | "code" | "scenario"

export interface QuizOption {
  id: string
  text: string
}

export interface QuizQuestion {
  id: string
  type: QuestionType
  question: string
  codeSnippet?: string
  options: QuizOption[]
  correctOptionId: string
  category: string
  difficulty: "Easy" | "Medium" | "Hard"
  explanation?: string
}

// Function to generate a dummy quiz based on parameters
export const generateDummyQuiz = (count: number, _topicId: string, _difficulty: string): QuizQuestion[] => {
  const baseQuestions: QuizQuestion[] = [
    {
      id: "q1",
      type: "mcq",
      question: "What is the primary purpose of a Virtual DOM in modern UI libraries?",
      options: [
        { id: "a", text: "To directly modify the browser's DOM faster." },
        { id: "b", text: "To keep a lightweight representation of the UI in memory and batch updates." },
        { id: "c", text: "To run JavaScript on the server instead of the client." },
        { id: "d", text: "To provide a sandboxed environment for CSS." }
      ],
      correctOptionId: "b",
      category: "Concepts",
      difficulty: "Medium"
    },
    {
      id: "q2",
      type: "code",
      question: "What will be the output of the following code snippet?",
      codeSnippet: `function mystery(a) {
  if (a <= 1) return 1;
  return a * mystery(a - 1);
}
console.log(mystery(4));`,
      options: [
        { id: "a", text: "12" },
        { id: "b", text: "24" },
        { id: "c", text: "16" },
        { id: "d", text: "Error" }
      ],
      correctOptionId: "b",
      category: "Algorithms",
      difficulty: "Medium"
    },
    {
      id: "q3",
      type: "scenario",
      question: "You are building a high-frequency trading dashboard. Which communication protocol is best suited for streaming real-time price updates to the client?",
      options: [
        { id: "a", text: "Standard HTTP GET polling every 5 seconds" },
        { id: "b", text: "WebSockets" },
        { id: "c", text: "REST API with Webhooks" },
        { id: "d", text: "GraphQL Mutations" }
      ],
      correctOptionId: "b",
      category: "Architecture",
      difficulty: "Hard"
    },
    {
      id: "q4",
      type: "code",
      question: "Identify the security vulnerability in this Express route:",
      codeSnippet: `app.get('/user', (req, res) => {
  const query = "SELECT * FROM users WHERE id = " + req.query.id;
  db.execute(query);
});`,
      options: [
        { id: "a", text: "Cross-Site Scripting (XSS)" },
        { id: "b", text: "SQL Injection" },
        { id: "c", text: "Cross-Site Request Forgery (CSRF)" },
        { id: "d", text: "Man-in-the-Middle (MitM)" }
      ],
      correctOptionId: "b",
      category: "Security",
      difficulty: "Easy"
    },
    {
      id: "q5",
      type: "mcq",
      question: "Which data structure uses LIFO (Last In, First Out) principle?",
      options: [
        { id: "a", text: "Queue" },
        { id: "b", text: "Tree" },
        { id: "c", text: "Stack" },
        { id: "d", text: "Linked List" }
      ],
      correctOptionId: "c",
      category: "Data Structures",
      difficulty: "Easy"
    }
  ]

  // Just return the requested number of questions (looping if necessary for dummy purposes)
  const result: QuizQuestion[] = []
  for(let i = 0; i < count; i++) {
    const q = baseQuestions[i % baseQuestions.length]
    result.push({
      ...q,
      id: `q${i}_${Date.now()}`
    })
  }
  return result
}
