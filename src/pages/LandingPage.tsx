import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/components/sections/Hero"
import { Trusted } from "@/components/sections/Trusted"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { Features } from "@/components/sections/Features"
import { Categories } from "@/components/sections/Categories"
import { LeaderboardPreview } from "@/components/sections/LeaderboardPreview"
import { Rewards } from "@/components/sections/Rewards"
import { Testimonials } from "@/components/sections/Testimonials"
import { FAQ } from "@/components/sections/FAQ"

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      
      <main>
        <Hero />
        <Trusted />
        <HowItWorks />
        <Features />
        <Categories />
        <LeaderboardPreview />
        <Rewards />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />
    </div>
  )
}
