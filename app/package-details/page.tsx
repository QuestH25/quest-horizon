"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ChevronLeft, ChevronRight } from "lucide-react"

const packageData: Record<string, any> = {
  standard: {
    id: "standard",
    title: "Enhanced / Medical Support",
    price: 4109,
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=600&fit=crop",
    overview:
      "A comprehensive package designed for clients seeking enhanced support and personalised experiences during their stay.",
    highlights: [
      "Professional care support with qualified practitioners",
      "Personal wellness consultations",
      "Customized activity schedules",
      "Daily therapeutic sessions",
      "Priority accommodation",
    ],
    included: [
      "Luxury accommodation (5 nights)",
      "Daily meals (breakfast, lunch, dinner)",
      "Airport transfers",
      "Professional care support",
      "Wellness activities",
      "Travel insurance",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Orientation",
        description: "Arrive in Marrakech, settle into accommodation, meet your care team",
      },
      {
        day: 2,
        title: "City Tour & Wellness",
        description: "Guided tour of Jemaa el-Fnaa square, wellness consultation, afternoon rest",
      },
      {
        day: 3,
        title: "Cultural Experience",
        description: "Visit traditional medina, spice market tour, therapeutic massage",
      },
      {
        day: 4,
        title: "Mountain Excursion",
        description: "Atlas Mountains trip, local village visit, guided nature walk",
      },
      { day: 5, title: "Relaxation & Reflection", description: "Spa treatments, meditation sessions, farewell dinner" },
      { day: 6, title: "Departure", description: "Final breakfast, airport transfer, departure" },
    ],
  },
  premium: {
    id: "premium",
    title: "Premium / VIP Experience",
    price: 4809,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=600&fit=crop",
    overview:
      "Our premium package offers exclusive VIP treatment with experienced care professionals and bespoke experiences.",
    highlights: [
      "Professional care coordinators available 24/7",
      "Private suite accommodation",
      "Fine dining options",
      "Personal concierge service",
      "Exclusive activities & experiences",
    ],
    included: [
      "VIP suite accommodation (7 nights)",
      "Premium meals (breakfast, lunch, dinner + snacks)",
      "Private transportation",
      "Professional care coordination",
      "Concierge service",
      "Full travel insurance",
      "Wellness programs",
    ],
    itinerary: [
      { day: 1, title: "VIP Arrival", description: "Private airport transfer, VIP suite check-in, personal tour" },
      {
        day: 2,
        title: "Consultation & Relaxation",
        description: "Care coordination consultation, spa day, dinner at premium restaurant",
      },
      {
        day: 3,
        title: "Private Cultural Tour",
        description: "Private medina tour with guide, exclusive shopping, traditional hammam",
      },
      {
        day: 4,
        title: "Luxury Mountain Experience",
        description: "Private mountain excursion, gourmet picnic, sunset viewing",
      },
      {
        day: 5,
        title: "Wellness Retreat",
        description: "Full-day wellness program, yoga, meditation, holistic treatments",
      },
      {
        day: 6,
        title: "Leisure & Adventure",
        description: "Desert quad biking or hot air balloon, Moroccan cooking class",
      },
      {
        day: 7,
        title: "Departure Preparation",
        description: "Final consultations, souvenir shopping, gourmet farewell dinner",
      },
    ],
  },
  deluxe: {
    id: "deluxe",
    title: "Deluxe / Royal Treatment",
    price: 6279,
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&h=600&fit=crop",
    overview:
      "The ultimate luxury experience - our deluxe package provides royal treatment with exclusive amenities and personalised care.",
    highlights: [
      "Royal palace-style accommodation",
      "Dedicated care coordination team",
      "Premium private chef services",
      "Bespoke itineraries",
      "Unlimited VIP services",
    ],
    included: [
      "Royal suite accommodation (10 nights)",
      "Private chef & meals prepared daily",
      "Private transportation",
      "Dedicated care coordination team",
      "Personal assistant 24/7",
      "Full luxury travel insurance",
      "Unlimited experiences & activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Royal Welcome",
        description: "Private aviation arrival, royal palace suite, personal staff orientation",
      },
      {
        day: 2,
        title: "Executive Care Assessment",
        description: "Comprehensive care needs discussion with coordination team, bespoke wellness plan",
      },
      {
        day: 3,
        title: "Exclusive Private Tour",
        description: "Royal gardens, private palace visits, exclusive artisan workshops",
      },
      {
        day: 4,
        title: "Culinary Masterclass",
        description: "Private chef cooking lesson, market tour, gourmet tasting menu",
      },
      { day: 5, title: "Desert Luxury", description: "Private desert safari, luxury tent experience, Berber feast" },
      { day: 6, title: "Wellness Immersion", description: "Full spa day, personal yoga sessions, holistic treatments" },
      {
        day: 7,
        title: "Adventure & Exploration",
        description: "Hot air balloon ride, mountain lodge experience, exclusive dining",
      },
      {
        day: 8,
        title: "Culture & Arts",
        description: "Private museum tours, artist meetings, exclusive gallery visits",
      },
      {
        day: 9,
        title: "Rejuvenation",
        description: "Extended spa treatments, meditation retreats, personal wellness consultations",
      },
      { day: 10, title: "Royal Farewell", description: "Final dinners, souvenir collection, departure preparations" },
    ],
  },
}

export default function PackageDetailsPage() {
  const searchParams = useSearchParams()
  const packageId = searchParams.get("package") || "standard"
  const pkg = packageData[packageId] || packageData.standard

  const [startDate, setStartDate] = useState<string>("")
  const [endDate, setEndDate] = useState<string>("")
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const today = new Date()
  const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))
  }

  const isDateInRange = (dateStr: string): boolean => {
    if (!startDate || !endDate) return false
    return dateStr >= startDate && dateStr <= endDate
  }

  const handleDateClick = (dateStr: string) => {
    if (!startDate) {
      // First date selected = start date
      setStartDate(dateStr)
      setEndDate("")
    } else if (!endDate) {
      // Second date selected
      if (dateStr < startDate) {
        // If second date is before first, swap them
        setEndDate(startDate)
        setStartDate(dateStr)
      } else {
        // Normal case: second date is after first
        setEndDate(dateStr)
      }
    } else {
      // Range already complete, clicking a new date resets to start
      setStartDate(dateStr)
      setEndDate("")
    }
  }

  const days = []
  const firstDay = getFirstDayOfMonth(currentMonth)
  const daysCount = getDaysInMonth(currentMonth)

  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysCount; i++) {
    days.push(i)
  }

  const monthYear = currentMonth.toLocaleString("default", { month: "long", year: "numeric" })

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="max-w-4xl mx-auto px-3 sm:px-4 md:px-8 py-8 sm:py-12 md:py-20 mt-16 md:mt-20">
        {/* Package Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B2B3E] mb-3 sm:mb-4">{pkg.title}</h1>
          <p className="text-[#6B7280] text-base sm:text-lg">{pkg.overview}</p>
        </div>

        {/* Hero Image */}
        <div className="rounded-lg overflow-hidden mb-8 sm:mb-12 h-48 sm:h-64 md:h-96 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <img src={pkg.image || "/placeholder.svg"} alt={pkg.title} className="w-full h-full object-cover" />
        </div>

        {/* Your Highlights */}
        <div className="mb-8 sm:mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2B3E] mb-4 sm:mb-6">Your Highlights</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {pkg.highlights.map((highlight: string, idx: number) => (
              <li key={idx} className="flex items-start gap-3 text-[#6B7280] text-sm sm:text-base">
                <span className="text-[#E8956F] font-bold flex-shrink-0">•</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* What's Included */}
        <div className="mb-8 sm:mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2B3E] mb-4 sm:mb-6">What's Included</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {pkg.included.map((item: string, idx: number) => (
              <div key={idx} className="flex items-start gap-3 p-3 sm:p-4 bg-[#F0FFF4] rounded-lg">
                <span className="text-[#00A8A8] text-xl flex-shrink-0">✓</span>
                <span className="text-[#0B2B3E] text-sm sm:text-base">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Itinerary */}
        <div className="mb-8 sm:mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2B3E] mb-4 sm:mb-6">Itinerary</h2>
          <div className="space-y-3 sm:space-y-4">
            {pkg.itinerary.map((item: any, idx: number) => (
              <div key={idx} className="flex gap-4 p-3 sm:p-4 border-l-4 border-[#E8956F] bg-[#FFF5F0] rounded">
                <div className="bg-[#E8956F] text-white rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center flex-shrink-0 text-xs sm:text-sm font-bold">
                  {item.day}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[#0B2B3E] text-sm sm:text-base">{item.title}</h4>
                  <p className="text-[#6B7280] text-xs sm:text-sm mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Availability Calendar - CHANGE: Updated for date range selection */}
        <div className="mb-8 sm:mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2B3E] mb-6 sm:mb-8">Availability Calendar</h2>

          <div className="bg-white border-2 border-[#E5E7EB] rounded-lg p-4 sm:p-6">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <button onClick={handlePrevMonth} className="p-2 hover:bg-[#F3F4F6] rounded">
                <ChevronLeft className="w-5 h-5 text-[#6B7280]" />
              </button>
              <h3 className="text-lg sm:text-xl font-bold text-[#0B2B3E]">{monthYear}</h3>
              <button onClick={handleNextMonth} className="p-2 hover:bg-[#F3F4F6] rounded">
                <ChevronRight className="w-5 h-5 text-[#6B7280]" />
              </button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center font-semibold text-[#6B7280] text-xs sm:text-sm">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {days.map((day, idx) => {
                const dateString = day
                  ? `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                  : ""

                const isStart = dateString === startDate
                const isEnd = dateString === endDate
                const isInRange = isDateInRange(dateString)

                return (
                  <button
                    key={idx}
                    onClick={() => dateString && handleDateClick(dateString)}
                    className={`aspect-square rounded-lg text-sm font-semibold transition-all ${
                      !day
                        ? "bg-transparent"
                        : isStart
                          ? "bg-[#00A8A8] text-white hover:bg-[#008888] ring-2 ring-[#00A8A8]"
                          : isEnd
                            ? "bg-[#E8956F] text-white hover:bg-[#D87E5C] ring-2 ring-[#E8956F]"
                            : isInRange
                              ? "bg-[#F0BE86] text-gray-900 hover:bg-[#e5b079]"
                              : dateString === todayString
                                ? "bg-[#F3F4F6] text-[#0B2B3E] hover:bg-[#E5E7EB] ring-2 ring-[#F0BE86]"
                                : "bg-[#F3F4F6] text-[#0B2B3E] hover:bg-[#E5E7EB]"
                    }`}
                    disabled={!day}
                  >
                    {day}
                  </button>
                )
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
              <p className="text-sm text-[#6B7280] mb-3 font-semibold">Date Range Selection:</p>
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#00A8A8] rounded"></div>
                  <span className="text-[#6B7280]">Start Date</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#E8956F] rounded"></div>
                  <span className="text-[#6B7280]">End Date</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-[#F0BE86] rounded"></div>
                  <span className="text-[#6B7280]">Selected Range</span>
                </div>
              </div>
            </div>
          </div>

          {startDate && endDate && (
            <div className="mt-6 p-4 sm:p-6 bg-[#F0FFF4] border-2 border-[#00A8A8] rounded-lg">
              <p className="text-[#0B2B3E] font-semibold mb-4">
                Selected Date Range: <span className="text-[#00A8A8]">{new Date(startDate).toLocaleDateString()}</span>{" "}
                to <span className="text-[#E8956F]">{new Date(endDate).toLocaleDateString()}</span>
              </p>
              <p className="text-[#6B7280] text-sm mb-4">
                Duration:{" "}
                {Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1}{" "}
                days
              </p>
              <Link href={`/care-needs?package=${packageId}&startDate=${startDate}&endDate=${endDate}`}>
                <button className="w-full py-3 bg-[#E8956F] text-white font-semibold rounded-lg hover:bg-[#D87E5C] transition-all hover:scale-105">
                  Proceed to Booking
                </button>
              </Link>
            </div>
          )}

          {startDate && !endDate && (
            <div className="mt-6 p-4 sm:p-6 bg-[#FFF5F0] border-2 border-[#E8956F] rounded-lg">
              <p className="text-[#0B2B3E] font-semibold">
                Start Date Selected: <span className="text-[#00A8A8]">{new Date(startDate).toLocaleDateString()}</span>
              </p>
              <p className="text-[#6B7280] text-sm mt-2">Please select an end date to complete your booking</p>
            </div>
          )}
        </div>

        {/* Price Summary */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400 flex gap-3 sm:gap-4">
          <Link href="/care-packages" className="flex-1">
            <button className="w-full py-2.5 sm:py-3 border-2 border-[#00A8A8] text-[#00A8A8] font-semibold rounded-lg hover:bg-[#F0FFF4] transition-all text-sm sm:text-base">
              Back to Packages
            </button>
          </Link>
          <div className="flex-1 bg-[#F0BE86] text-white p-3 sm:p-4 rounded-lg text-center">
            <p className="text-xs sm:text-sm opacity-90">Total Price</p>
            <p className="text-2xl sm:text-3xl font-bold">£{pkg.price}</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
