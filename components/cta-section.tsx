'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

export default function CTASection() {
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

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#226D68] via-[#226D68]/95 to-[#226D68]">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          Ready to Plan Your Journey?
        </h2>
        <p className={`text-lg text-white/90 mb-10 max-w-xl mx-auto transition-all duration-1000 delay-100 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          Let's discuss your preferences, requirements, and dreams. Our team is here to create a bespoke travel experience.
        </p>

        <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <Link href="/contact" className="px-8 py-4 bg-[#F0BE86] hover:bg-[#e6a875] text-gray-900 font-bold rounded-lg transition-all duration-300 text-base hover:shadow-lg hover:scale-105">
            Enquire Now
          </Link>
          <button className="px-8 py-4 border-2 border-white text-white hover:bg-white/10 font-bold rounded-lg transition-all duration-300 text-base">
            Download Brochure
          </button>
        </div>

        <p className={`text-white/70 text-sm mt-8 transition-all duration-1000 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          Call us or email: <a href="mailto:hello@questhorizon.com" className="text-[#F0BE86] font-semibold hover:underline">hello@questhorizon.com</a>
        </p>
      </div>
    </section>
  )
}
