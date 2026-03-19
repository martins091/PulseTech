import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { StatsSection } from "@/components/home/stats-section"
import { FeaturesOverview } from "@/components/home/features-overview"
import { DashboardPreview } from "@/components/home/dashboard-preview"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <FeaturesOverview />
      <DashboardPreview />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
