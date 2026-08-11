import { motion } from "framer-motion"
import { 
  Bot, Layout, Server, Settings, Link, Shield, 
  Database, BrainCircuit, Code2, Coffee, FileCode2, 
  TerminalSquare, MonitorSmartphone, Network, Cloud, 
  Container, Terminal, Atom, Hexagon
} from "lucide-react"

export function Categories() {
  const categories = [
    { name: "Artificial Intelligence", icon: <Bot className="w-5 h-5" /> },
    { name: "Frontend", icon: <Layout className="w-5 h-5" /> },
    { name: "Backend", icon: <Server className="w-5 h-5" /> },
    { name: "DevOps", icon: <Settings className="w-5 h-5" /> },
    { name: "Blockchain", icon: <Link className="w-5 h-5" /> },
    { name: "Cyber Security", icon: <Shield className="w-5 h-5" /> },
    { name: "Data Science", icon: <Database className="w-5 h-5" /> },
    { name: "Machine Learning", icon: <BrainCircuit className="w-5 h-5" /> },
    { name: "Python", icon: <Code2 className="w-5 h-5" /> },
    { name: "Java", icon: <Coffee className="w-5 h-5" /> },
    { name: "C++", icon: <FileCode2 className="w-5 h-5" /> },
    { name: "DSA", icon: <TerminalSquare className="w-5 h-5" /> },
    { name: "Operating Systems", icon: <MonitorSmartphone className="w-5 h-5" /> },
    { name: "DBMS", icon: <Database className="w-5 h-5" /> },
    { name: "Computer Networks", icon: <Network className="w-5 h-5" /> },
    { name: "Cloud Computing", icon: <Cloud className="w-5 h-5" /> },
    { name: "Docker", icon: <Container className="w-5 h-5" /> },
    { name: "Linux", icon: <Terminal className="w-5 h-5" /> },
    { name: "React", icon: <Atom className="w-5 h-5" /> },
    { name: "Node.js", icon: <Hexagon className="w-5 h-5" /> }
  ]

  return (
    <section id="challenges" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Explore Topics</h2>
            <p className="text-foreground-muted text-lg">
              Choose from our curated list of technical domains or create a custom challenge.
            </p>
          </div>
          <button className="whitespace-nowrap px-6 py-3 rounded-full bg-surface hover:bg-surface-elevated text-foreground font-medium transition-colors border border-border-strong">
            View All Topics
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (index % 10) * 0.05 }}
              className="group cursor-pointer p-4 rounded-xl bg-card border border-border-subtle hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div className="text-foreground-muted group-hover:text-primary transition-colors">
                  {category.icon}
                </div>
                <span className="text-sm font-medium text-foreground-muted group-hover:text-foreground transition-colors">
                  {category.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
