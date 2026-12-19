import { AboutSection } from "@/components/marketing/about-section"
import { FeaturesSection } from "@/components/marketing/features-section"
import { HeroSection } from "@/components/marketing/hero-section"
import { HowItWorksSection } from "@/components/marketing/how-it-works-section"
import { MarketingFooter } from "@/components/marketing/marketing-footer"
import { MarketingNav } from "@/components/marketing/marketing-nav"

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col bg-white">
      <MarketingNav />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AboutSection />
      </main>
      <MarketingFooter />
    </div>
  )
}