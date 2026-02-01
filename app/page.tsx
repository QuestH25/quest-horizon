import Header from "@/components/header"
import Hero from "@/components/hero"
import TrustBlocks from "@/components/trust-blocks"
import ExperienceSection from "@/components/experience-section"
import BrochuresSection from "@/components/brochures-section"
import CTASection from "@/components/cta-section"
import Testimonials from "@/components/testimonials"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBlocks />
      <ExperienceSection />
      <BrochuresSection />
      <CTASection />
      <Testimonials />
      <Footer />
    </main>
  )
}