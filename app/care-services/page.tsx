"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import {
  Heart,
  Pill,
  ActivitySquare,
  Brain,
  Stethoscope,
  User,
  ChevronRight,
  Briefcase,
  Armchair as Wheelchair,
  Compass,
  Sunrise as Nurse,
} from "lucide-react"

const services = [
  { icon: Heart, title: "24/7 Nursing Support", desc: "Day & night supervision from licensed professionals" },
  { icon: Pill, title: "Medication Monitoring", desc: "Professional prescription and medication management" },
  { icon: User, title: "Personal Assistance", desc: "Help with mobility, meals, and daily routines" },
  { icon: Stethoscope, title: "Medical Liaison", desc: "Coordination with healthcare providers" },
  { icon: ActivitySquare, title: "Wellness Support", desc: "Reassurance, supervision, and wellbeing focus" },
  { icon: Brain, title: "Emergency Response", desc: "Immediate medical liaison and crisis support" },
]

const accessibilityServices = [
  "Adapted hotel rooms",
  "Ramps & step-free access",
  "Wheelchair-adapted vehicles",
  "Assistance with transfers",
]

const tourServices = [
  "Slow-paced guided cultural tours",
  "Wheelchair-friendly museums & gardens",
  "Private panoramic city tours",
  "Adapted itineraries based on mobility level",
]

const nursingServices = [
  "24/7 nursing supervision",
  "Medication management",
  "Post-surgery or recovery care",
  "Emergency coordination & medical liaison",
]

export default function CareServicesPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
       <section className="relative h-48 md:h-64 lg:h-96 w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=1200&h=500&fit=crop")',
          }}
        >
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4">
              CARE
              <br />
              SERVICES
            </h1>
          </div>
        </div>
      </section>

      {/* CHANGE: Updated intro paragraph with comprehensive care description */}
      <section className="max-w-6xl mx-auto px-3 sm:px-4 md:px-8 py-12 sm:py-16 md:py-24">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#226D68] mb-8 sm:mb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          Professional Care Services
        </h2>

        {/* Intro Section */}
        <div className="mb-12 sm:mb-16 p-6 sm:p-8 bg-[#226D68]/5 rounded-lg border-l-4 border-[#226D68] animate-in fade-in slide-in-from-left-4 duration-700">
          <h3 className="text-xl sm:text-2xl font-bold text-[#226D68] mb-4">Care at the Heart of Everything We Do</h3>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
            At Quest & Horizon, care is at the heart of everything we do. We coordinate professional, discreet, and
            compassionate care services to ensure our clients feel safe, supported, and respected throughout their stay
            in Morocco.
          </p>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Our care services are delivered in partnership with licensed and experienced healthcare professionals, and
            are tailored to each client's individual needs.
          </p>
        </div>

        {/* Who Our Services Are For */}
        <div className="mb-12 sm:mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h3 className="text-xl sm:text-2xl font-bold text-[#226D68] mb-6">Who Our Care Services Are For</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {[
              "Elderly travellers",
              "Individuals with physical disabilities",
              "Clients with learning disabilities",
              "People recovering from illness or surgery",
              "Travellers who require reassurance, supervision, or daily assistance",
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-[#F0BE86]/10 rounded-lg">
                <ChevronRight className="w-5 h-5 text-[#226D68] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm sm:text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* What We Provide */}
        <div className="mb-12 sm:mb-16">
          <h3 className="text-xl sm:text-2xl font-bold text-[#226D68] mb-8">What We Provide</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="animate-in fade-in slide-in-from-bottom-4 duration-700 p-4 sm:p-6 rounded-lg border-2 border-transparent hover:border-[#226D68] bg-[#F0FFF4] transition-all group cursor-pointer"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <div className="mb-3 sm:mb-4 inline-block p-2 sm:p-3 bg-[#226D68] text-white rounded-lg group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <h4 className="font-bold text-[#226D68] mb-1 sm:mb-2 text-base sm:text-lg">{service.title}</h4>
                  <p className="text-[#6B7280] text-xs sm:text-sm leading-relaxed">{service.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tailored Care Plans */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 p-6 sm:p-8 bg-[#F0BE86]/10 rounded-lg border-l-4 border-[#F0BE86]">
          <h3 className="text-xl sm:text-2xl font-bold text-[#226D68] mb-4 flex items-center gap-3">
            <Briefcase className="w-6 h-6" />
            Tailored Care Plans
          </h3>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-4">
            Every client is different. Care services are fully customised based on:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {["Level of autonomy", "Health and mobility needs", "Length of stay", "Personal preferences"].map(
              (item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                  <span className="text-[#F0BE86] font-bold">✓</span> {item}
                </li>
              ),
            )}
          </ul>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed font-semibold text-[#226D68]">
            This ensures dignity, comfort, and peace of mind for both clients and their families.
          </p>
        </div>

        {/* Wheelchair Accessibility Section */}
        <div className="mt-12 sm:mt-16 mb-12 sm:mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h3 className="text-xl sm:text-2xl font-bold text-[#226D68] mb-6 flex items-center gap-3">
            <Wheelchair className="w-6 h-6" />
            Wheelchair Accessibility
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {accessibilityServices.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-[#F0BE86]/10 rounded-lg">
                <ChevronRight className="w-5 h-5 text-[#226D68] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm sm:text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Accessible Tours & Activities Section */}
        <div className="mb-12 sm:mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h3 className="text-xl sm:text-2xl font-bold text-[#226D68] mb-6 flex items-center gap-3">
            <Compass className="w-6 h-6" />
            Accessible Tours & Activities
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {tourServices.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-[#226D68]/5 rounded-lg">
                <ChevronRight className="w-5 h-5 text-[#F0BE86] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm sm:text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Nursing & Medical Support Section */}
        <div className="mb-12 sm:mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 p-6 sm:p-8 bg-gradient-to-r from-[#226D68]/5 to-[#F0BE86]/5 rounded-lg border-l-4 border-[#226D68]">
          <h3 className="text-xl sm:text-2xl font-bold text-[#226D68] mb-6 flex items-center gap-3">
            <Nurse className="w-6 h-6" />
            Nursing & Medical Support
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {nursingServices.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-[#226D68]/20">
                <Heart className="w-5 h-5 text-[#226D68] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm sm:text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Commitment Section */}
        <div className="mt-12 sm:mt-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#226D68] mb-4">Our Commitment</h3>
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            We believe travel should remain accessible, enjoyable, and stress-free — even for those who need extra
            support. Our role is to coordinate care seamlessly, allowing clients to focus on rest, wellbeing, and
            meaningful experiences.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
