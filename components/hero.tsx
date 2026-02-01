"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative w-full overflow-hidden pt-0">
      <div className="relative h-screen sm:h-[600px] md:h-[700px]">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-28%20at%2021.53.24%20%281%29-6kRwD7Hffori0pXiKKYusJsQ1Fi855.jpeg")',
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50 animate-in fade-in duration-1000"></div>
        </div>

        <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 text-center z-10">
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 text-balance transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Luxury Care Travel Made Simple
          </h1>
          <p
            className={`text-sm sm:text-base md:text-lg lg:text-xl text-white/95 max-w-3xl mb-2 sm:mb-3 text-balance transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Premium destinations with 24/7 professional care support
          </p>
          <p
            className={`text-xs sm:text-sm text-white/80 max-w-2xl mb-8 sm:mb-12 text-balance transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Safe, accessible, and dignified travel experiences for those needing support
          </p>
          
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-8 transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}>
            <Link href="/contact">
              <button className="px-8 py-3 bg-[#226D68] hover:bg-[#1a5250] text-white font-semibold rounded-lg transition-all duration-300 text-base hover:scale-105 hover:shadow-lg">
                Enquire Now
              </button>
            </Link>
            <a 
              href="/brochures/quest-horizon-brochure.pdf" 
              download="Quest-Horizon-Brochure.pdf"
              className="px-8 py-3 bg-[#F0BE86] hover:bg-[#e6a875] text-gray-900 font-semibold rounded-lg transition-all duration-300 text-base hover:scale-105 hover:shadow-lg inline-block cursor-pointer"
            >
              Download Brochure
            </a>
          </div>

          {/* Email visibility */}
          <div className={`flex items-center justify-center gap-2 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}>
            <span className="text-white/80 text-xs sm:text-sm">Questions? Email us:</span>
            <a href="mailto:info@questhorizon.co.uk" className="text-[#F0BE86] font-semibold text-xs sm:text-sm hover:underline">
              info@questhorizon.co.uk
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
