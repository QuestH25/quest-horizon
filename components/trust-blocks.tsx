'use client'

import { useEffect, useRef, useState } from 'react'

export default function TrustBlocks() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const blocks = [
    {
      title: "Who We Are",
      description: "Premium care travel specialists with 10+ years of experience providing safe, dignified travel for clients requiring support.",
      icon: "🏢"
    },
    {
      title: "What We Provide",
      description: "Comprehensive care coordination, 24/7 nursing support, accessible accommodations, and personalized experience planning.",
      icon: "✓"
    },
    {
      title: "Where We Operate",
      description: "Our services are focused exclusively on Morocco, helping you plan care and accommodation with local support throughout your journey.",
      icon: "🌍"
    },
    {
      title: "Care Standards",
      description: "All staff are trained professionals with medical background, backgrounds checks, and commitment to dignity and accessibility.",
      icon: "⭐"
    }
  ]

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            Why Choose Quest & Horizon
          </h2>
          <p className={`text-gray-600 text-lg max-w-2xl mx-auto transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            Premium care, professional service, and unforgettable experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {blocks.map((block, i) => (
            <div
              key={i}
              className={`bg-white rounded-xl p-8 border border-gray-200 hover:shadow-lg hover:border-[#226D68] transition-all duration-500 transform ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl mb-4">{block.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{block.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{block.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
