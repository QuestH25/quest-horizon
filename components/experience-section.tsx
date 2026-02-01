'use client'

import { useEffect, useRef, useState } from 'react'

export default function ExperienceSection() {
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

  const values = [
    "Personalised care coordination tailored to your needs",
    "24/7 professional nursing and medical support",
    "Accessible luxury accommodations in premium hotels",
    "Seamless travel logistics and transfers",
    "Respectful, dignified service from trained professionals",
    "Flexible itineraries adapted to your pace and preferences",
    "Focus on wellbeing, comfort, and memorable experiences",
    "Peace of mind for you and your family"
  ]

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image */}
          <div className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <div className="h-96 sm:h-96 lg:h-[500px] bg-gradient-to-br from-[#226D68]/10 via-[#F0BE86]/5 to-gray-100 flex items-center justify-center">
                <div className="text-6xl">🌍</div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className={`transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 text-balance">
              Experience Travel Without Limits
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              We believe that needing support shouldn't mean missing out on amazing travel experiences. Our holistic approach combines luxury accommodations, professional care, and unforgettable moments.
            </p>

            <div className="space-y-4">
              {values.map((value, i) => (
                <div 
                  key={i}
                  className={`flex items-start gap-4 transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${200 + i * 50}ms` }}
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-[#226D68] text-white text-sm font-bold">
                      ✓
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium text-base">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className={`mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}>
              <a href="/contact" className="px-8 py-3 bg-[#226D68] hover:bg-[#1a5250] text-white font-semibold rounded-lg transition-all duration-300 text-center hover:shadow-lg">
                Enquire Today
              </a>
              <button className="px-8 py-3 border-2 border-[#226D68] text-[#226D68] hover:bg-[#226D68]/5 font-semibold rounded-lg transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
