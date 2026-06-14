import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { CoffeeJourneyTimeline } from '@/components/coffee-journey'
import { CertificationsMarquee } from '@/components/certifications-marquee'
import { ExportImpactStats } from '@/components/export-stats'
import { ProductCatalog } from '@/components/product-catalog'
import { ServicesAndCompliance } from '@/components/services-compliance'
import { ContactAndInquiry } from '@/components/contact-inquiry'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="bg-[#F9F8F6] min-h-screen">
      <Navigation />
      <HeroSection />
      <CoffeeJourneyTimeline />
      <CertificationsMarquee />
      <ExportImpactStats />
      <ProductCatalog />
      <ServicesAndCompliance />
      <ContactAndInquiry />
      <Footer />
    </main>
  )
}
