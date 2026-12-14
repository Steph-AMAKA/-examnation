import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "@/components/features/landing/hero-section"
import { FeaturesSection } from "@/components/features/landing/features-section"
import { ExamsSection } from "@/components/features/landing/exams-section"
import { CTASection } from "@/components/features/landing/cta-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <ExamsSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  )
}
