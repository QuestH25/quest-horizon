"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Care Packages", href: "/care-packages" },
    { label: "Accommodation", href: "/accommodation" },
    { label: "Care Services", href: "/care-services" },
    { label: "Contact", href: "/contact" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#F0BE86] shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Desktop Navigation - Logo centered with navigation on both sides */}
        <div className="hidden md:flex items-center justify-center gap-8 lg:gap-12">
          {navLinks.slice(0, 3).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`${
                isScrolled ? "text-gray-800 hover:text-[#226D68]" : "text-white hover:text-[#F0BE86]"
              } font-medium text-sm transition-all duration-300 hover:scale-105`}
            >
              {item.label}
            </Link>
          ))}

          {/* Logo/Brand - Centered */}
          <Link href="/" className="flex items-center cursor-pointer mx-4 lg:mx-8">
            <div className="text-2xl lg:text-3xl font-bold tracking-tight transition-all duration-300 whitespace-nowrap">
              <span className={isScrolled ? "text-[#226D68]" : "text-white"}>QUEST</span>
              <span className={isScrolled ? "text-gray-700" : "text-[#F0BE86]"}> & HORIZON</span>
            </div>
          </Link>

          {navLinks.slice(3).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`${
                isScrolled ? "text-gray-800 hover:text-[#226D68]" : "text-white hover:text-[#F0BE86]"
              } font-medium text-sm transition-all duration-300 hover:scale-105`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-between">
          <Link href="/" className="flex items-center cursor-pointer">
            <div className="text-xl font-bold tracking-tight transition-all duration-300">
              <span className={isScrolled ? "text-[#226D68]" : "text-white"}>QUEST</span>
              <span className={isScrolled ? "text-gray-700" : "text-[#F0BE86]"}> & HORIZON</span>
            </div>
          </Link>

          <button
            className={`transition-all duration-300 ${isScrolled ? "text-gray-800" : "text-white"}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#226D68]/95 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="px-4 py-4 space-y-3 max-w-7xl mx-auto">
            {navLinks.map((item, i) => (
              <Link
                key={item.label}
                href={item.href}
                className="block text-white hover:text-[#F0BE86] font-medium transition-all duration-300 hover:translate-x-2 hover:scale-105"
                onClick={() => setIsOpen(false)}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
