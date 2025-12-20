"use client"

import { useEffect, useState } from "react"

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Show loading screen for 3 seconds on every page load
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-[#1a2332] via-[#2C3E50] to-[#1a2332]">
      {/* Background animated blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-[#226D68]/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-[#F0BE86]/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "700ms" }}
        ></div>
      </div>

      {/* Animated content */}
      <div className="relative text-center px-4">
        {/* Rotating outer ring */}
        <div className="absolute inset-0 flex items-center justify-center animate-spin-slow">
          <div className="w-[280px] h-[280px] md:w-[350px] md:h-[350px] rounded-full border-2 border-[#F0BE86]/30"></div>
        </div>

        {/* Pulsing inner ring */}
        <div className="absolute inset-0 flex items-center justify-center animate-ping-slow">
          <div className="w-[250px] h-[250px] md:w-[320px] md:h-[320px] rounded-full border border-[#226D68]/20"></div>
        </div>

        {/* Logo with glow effect */}
        <div className="relative z-10 animate-in fade-in zoom-in duration-1000">
          <div className="relative">
            {/* Glow effect behind logo */}
            <div className="absolute inset-0 blur-2xl opacity-50 animate-pulse">
              <img
                src="/images/whatsapp-image-2025-12-15-at-00.png"
                alt=""
                className="w-60 h-60 md:w-80 md:h-80 object-contain mx-auto"
              />
            </div>

            {/* Main logo with float animation */}
            <img
              src="/images/whatsapp-image-2025-12-15-at-00.png"
              alt="Quest Horizon Logo"
              className="relative w-60 h-60 md:w-80 md:h-80 object-contain mx-auto animate-float"
            />
          </div>

          {/* Company name and loading dots */}
          <div className="mt-6 md:mt-8 space-y-3">
            <p className="text-xl md:text-3xl font-bold bg-gradient-to-r from-[#226D68] via-[#F0BE86] to-[#226D68] bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              QUEST & HORIZON
            </p>
            {/* Loading dots */}
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-[#F0BE86] rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-[#F0BE86] rounded-full animate-bounce"
                style={{ animationDelay: "100ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-[#F0BE86] rounded-full animate-bounce"
                style={{ animationDelay: "200ms" }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
