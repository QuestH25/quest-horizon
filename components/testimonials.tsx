"use client"

import { useRef, useEffect, useState } from "react"

export default function Testimonials() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-white relative overflow-hidden" ref={sectionRef}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* CHANGE: Replaced testimonial section with director's message */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-8 sm:mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          A Word from Our Director
        </h2>

        <div
          className={`bg-white rounded-xl shadow-lg p-6 sm:p-8 md:p-12 mb-8 mt-8 sm:mt-12 transition-all duration-500 transform hover:shadow-2xl ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <p className="text-gray-700 mb-6 sm:mb-8 leading-relaxed italic text-sm sm:text-base md:text-lg animate-in fade-in duration-500">
            "At Quest & Horizon, we believe that everyone deserves the opportunity to experience the beauty of Morocco,
            regardless of their support needs. By bridging the gap between premium travel and professional care, we
            ensure every journey is safe, dignified, and deeply enriching. Our dual-team approach—combining UK standards
            with Moroccan hospitality—is what sets us apart."
          </p>
        </div>
      </div>
    </section>
  )
}
