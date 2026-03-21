'use client'

import { useEffect, useRef, useState } from 'react'
import { FileText, Download } from 'lucide-react'

export default function BrochuresSection() {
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

  const brochures = [
    {
      title: "Destination Brochure 2026",
      description: "Comprehensive guide to our featured destinations, accessibility features, and experience highlights.",
      icon: "🌍",
      filename: "Quest-Horizon-Destinations-2026.pdf"
    },
    {
      title: "Care & Supported Travel Brochure",
      description: "Detailed information about our care services, nursing support, and safety standards.",
      icon: "❤️",
      filename: "Quest-Horizon-Care-Services.pdf"
    },
    {
      title: "Family & Companion Travel Guide",
      description: "Information for family members and companions traveling with our clients.",
      icon: "👨‍👩‍👧‍👦",
      filename: "Quest-Horizon-Family-Guide.pdf"
    }
  ]

  const handleDownload = (filename: string) => {
    // Create a simple download link
    const link = document.createElement('a')
    link.href = `/Brochure Q&H - Copy.pdf`
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            Download Our Brochures
          </h2>
          <p className={`text-gray-600 text-lg max-w-2xl mx-auto transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            Get detailed information about our services, destinations, and care offerings
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {brochures.map((brochure, i) => (
            <div
              key={i}
              className={`bg-white rounded-xl p-8 border border-gray-200 hover:shadow-lg hover:border-[#226D68] transition-all duration-500 transform flex flex-col ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-5xl mb-4">{brochure.icon}</div>
              
              <div className="flex-grow mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{brochure.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{brochure.description}</p>
              </div>

              <button
                onClick={() => handleDownload(brochure.filename)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#226D68] hover:bg-[#1a5250] text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg w-full group"
              >
                <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                Download PDF
              </button>
            </div>
          ))}
        </div>

        {/* Alternative CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-400 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <p className="text-gray-600 mb-4">
            Can't find what you're looking for?
          </p>
          <a 
            href="/contact"
            className="inline-block px-8 py-3 border-2 border-[#226D68] text-[#226D68] hover:bg-[#226D68] hover:text-white font-semibold rounded-lg transition-all duration-300"
          >
            Request Custom Materials
          </a>
        </div>
      </div>
    </section>
  )
}
