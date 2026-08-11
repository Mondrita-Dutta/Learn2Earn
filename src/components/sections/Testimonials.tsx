import { motion } from "framer-motion"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Michael Chang",
      role: "Senior Frontend Engineer",
      content: "The quality of the AI-generated React questions is mind-blowing. I use this daily to prepare for interviews and have earned over 500 XLM in the process.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
    },
    {
      name: "Jessica Rivera",
      role: "DevOps Specialist",
      content: "Learn2Earn gamifies learning in a way I've never seen before. The leaderboard keeps me competitive, and the smart contract payouts are instant.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica"
    },
    {
      name: "Omar Farooq",
      role: "Full Stack Developer",
      content: "I started using this to learn Python, and now I'm completing advanced challenges. Getting paid to learn is the ultimate motivation hack.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Omar"
    }
  ]

  return (
    <section className="py-24 bg-surface border-y border-border-subtle relative">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Loved by Developers</h2>
          <p className="text-foreground-muted text-lg">
            Join thousands of developers who are already earning while they learn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border-subtle p-8 rounded-3xl hover:border-primary/30 transition-colors"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground-muted mb-8 leading-relaxed text-lg">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full bg-surface-elevated"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-foreground-subtle">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
