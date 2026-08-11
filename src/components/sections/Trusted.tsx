import { motion } from "framer-motion"

export function Trusted() {
  const stats = [
    { label: "Questions Generated", value: "10K+" },
    { label: "Challenges Completed", value: "50K+" },
    { label: "Active Learners", value: "500+" },
    { label: "XLM Distributed", value: "1000+" },
  ]

  return (
    <section className="py-20 border-y border-border-subtle bg-surface/50 relative">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col gap-2"
            >
              <div className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-foreground-muted font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
