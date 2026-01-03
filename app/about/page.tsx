"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { Heart, Shield, Users } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-48 md:h-64 lg:h-96 w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1578926078328-123456789012?w=1200&h=500&fit=crop")',
          }}
        >
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4">
              ABOUT
              <br />
              QUEST & HORIZON
            </h1>
          </div>
        </div>
      </section>

      {/* Who We Are Section - CHANGE: Updated with accurate company information */}
      <section className="max-w-6xl mx-auto px-3 sm:px-4 md:px-8 py-12 sm:py-16 md:py-24">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#226D68] mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          Who We Are
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="text-[#6B7280] leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base"><br />
              Quest & Horizon is a UK-based care and supported travel coordination service, specialising in tailor-made
              supported holidays.We specialise in supported and accessible holidays, including wheelchair users and clients requiring professional nursing care.
              Our services are designed to combine dignity, safety, and independence with luxury travel experiences,
              We work closely with carefully selected accommodation partners and licensed care
              professionals to provide safe, comfortable, and meaningful experiences for individuals who require
              additional support while travelling.
            </p>
            <p className="text-[#6B7280] leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
              Our service is designed for elderly travellers, individuals with disabilities, people recovering from
              illness, and anyone who values peace of mind, dignity, and personalised care during their stay.
            </p>
            <div className="space-y-2">
              
            </div>
          </div>
          <div className="animate-in fade-in slide-in-from-right duration-700 delay-200">
            <p className="font-bold text-[#0B2B3E] text-sm sm:text-base">Our Mission:</p>
            <p className="text-[#6B7280] text-sm sm:text-base">
                To make international travel accessible, safe, and enriching for clients who need support — without
                compromising comfort, independence, or quality of life.
              </p>
            <p className="text-[#6B7280] leading-relaxed mb-4 text-sm sm:text-base">
              We coordinate supported stays that may include carefully selected accommodation options, personalised care
              and daily assistance, wellness and recovery-focused support, local experiences adapted to individual
              abilities, and ongoing coordination before, during, and after the stay.
            </p>
            <p className="text-[#6B7280] leading-relaxed mb-4 text-sm sm:text-base">
              All services are tailor-made, based on individual needs, preferences, and availability. We believe that
              everyone deserves the opportunity to travel with confidence, supported by professionals who understand
              both care needs and cultural sensitivity.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach Section */}
      <section className="bg-[#F0FFF4] py-12 sm:py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#226D68] mb-8 sm:mb-12 text-center">
            Our Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {[
              {
                icon: Heart,
                title: "Client-Centred",
                desc: "Every plan is built around your physical, emotional, and personal needs",
              },
              {
                icon: Shield,
                title: "Safety-First",
                desc: "We prioritise risk awareness, continuity of care, and clear communication",
              },
              {
                icon: Users,
                title: "Professional",
                desc: "We collaborate with experienced, licensed care providers and trusted partners",
              },
              {
                icon: Shield,
                title: "Transparent",
                desc: "No fixed packages — every stay is discussed, adapted, and confirmed individually",
              },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div
                  key={idx}
                  className="animate-in fade-in slide-in-from-bottom-4 duration-700 p-4 sm:p-6 md:p-8 bg-white rounded-lg text-center hover:shadow-xl transition-shadow"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <Icon className="w-10 h-10 sm:w-12 sm:h-12 text-[#226D68] mx-auto mb-3 sm:mb-4" />
                  <h3 className="font-bold text-[#226D68] mb-2 text-sm sm:text-base">{item.title}</h3>
                  <p className="text-[#6B7280] text-xs sm:text-sm">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Commitment Section */}
      <section className="max-w-6xl mx-auto px-3 sm:px-4 md:px-8 py-12 sm:py-16 md:py-24">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#226D68] mb-8 sm:mb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          Our Commitment
        </h2>
        <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <p className="text-[#6B7280] leading-relaxed text-sm sm:text-base mb-6">
            Quest & Horizon does not operate as a medical provider or travel agency. We act as a care coordination and
            supported travel service, ensuring that all arrangements are handled responsibly and ethically through
            approved third-party professionals.
          </p>
          <p className="text-[#6B7280] leading-relaxed text-sm sm:text-base font-semibold italic">
            "At Quest & Horizon, we believe that everyone deserves the opportunity to experience the beauty of Morocco,
            regardless of their support needs. By bridging the gap between premium travel and professional care, we
            ensure every journey is safe, dignified, and deeply enriching. Our dual-team approach—combining UK standards
            with Moroccan hospitality—is what sets us apart."
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
