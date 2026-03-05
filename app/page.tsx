import { HeroSplit } from "@/components/hero-split"
import { StatsBanner } from "@/components/stats-banner"
import { FeaturesGrid } from "@/components/features-grid"
import { Services } from "@/components/services"
import { ProcessSection } from "@/components/process-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Contact } from "@/components/contact"
import { ScrollIndicator } from "@/components/scroll-indicator"
import { BackToTop } from "@/components/back-to-top"

export default function HomePage() {
  return (
    <main className="min-h-screen scroll-smooth">
      <ScrollIndicator />
      <HeroSplit />
      <StatsBanner />
      <FeaturesGrid />
      <Services />
      <ProcessSection />
      <TestimonialsSection />
      <Contact />
      <BackToTop />
    </main>
  )
}
