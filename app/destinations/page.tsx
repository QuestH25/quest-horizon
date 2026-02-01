'use client'

import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"

export default function Destinations() {
  const destinations = [
    {
      id: 1,
      country: "Morocco",
      city: "Marrakech",
      description: "The Red City combines historic medinas, luxury riads, and vibrant culture with full care support",
      hotelStandard: "5 Star Luxury Riads",
      accessibility: "Adapted riads with accessible rooms and facilities",
      experience: "Medina exploration, souks, cultural shows, fine dining",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-28%20at%2021.53.25%20%286%29-D8POTKWEpgW6jaVDv5bNNkILx8616h.jpeg"
    },
    {
      id: 2,
      country: "Morocco",
      city: "Fez",
      description: "Ancient imperial city with stunning medina architecture and authentic Moroccan experiences",
      hotelStandard: "5 Star Heritage Hotels",
      accessibility: "Accessible accommodations in historic medina",
      experience: "Historic tours, traditional crafts, local markets",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-28%20at%2021.54.21%20%282%29-BvGx7cZ3QY8EyqGNv1v6EdOSTBSSW3.jpeg"
    },
    {
      id: 3,
      country: "Morocco",
      city: "Casablanca",
      description: "Modern cosmopolitan city with Hassan II Mosque, beachfront luxury, and contemporary amenities",
      hotelStandard: "4-5 Star Modern Resorts",
      accessibility: "Full wheelchair accessibility in modern hotels",
      experience: "Beachfront relaxation, cultural landmarks, fine dining",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-28%20at%2021.53.24%20%281%29-6kRwD7Hffori0pXiKKYusJsQ1Fi855.jpeg"
    },
    {
      id: 4,
      country: "Morocco",
      city: "Essaouira",
      description: "Coastal gem with Atlantic beaches, fresh seafood, and relaxed bohemian atmosphere",
      hotelStandard: "4-5 Star Beach Resorts",
      accessibility: "Beach accessible hotels with adapted facilities",
      experience: "Beach activities, water sports, local markets, fresh cuisine",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-28%20at%2021.53.24%20%283%29-7L6OcPUgbfQGvJPoRkhAy0wnuzNvjA.jpeg"
    },
    {
      id: 5,
      country: "Morocco",
      city: "Meknes",
      description: "Imperial city with grand Bab Mansour gate and less crowded authentic Moroccan charm",
      hotelStandard: "4-5 Star Comfortable Hotels",
      accessibility: "Accessible accommodations with care support nearby",
      experience: "Imperial sites, local culture, artisan crafts, leisurely exploration",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-28%20at%2021.53.24%20%285%29-NoDCbSPcYhun9iylGPG7aBchwsq3XW.jpeg"
    },
    {
      id: 6,
      country: "Morocco",
      city: "Tangier",
      description: "Gateway to Africa where Mediterranean meets Atlantic with stunning coastal views",
      hotelStandard: "4-5 Star Clifftop Resorts",
      accessibility: "Modern resorts with full accessibility features",
      experience: "Coastal walks, cultural blend, fine dining with ocean views",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-28%20at%2021.53.24%20%284%29-i57JKVqL2lzbZlH6faS2NvLmGqDo8R.jpeg"
    },
  ]

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section with Background Image */}
      <section className="relative w-full h-[450px] sm:h-[500px] md:h-[600px] mt-0 overflow-hidden flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-28%20at%2021.53.24%20%281%29-6kRwD7Hffori0pXiKKYusJsQ1Fi855.jpeg")',
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
            Explore Morocco
          </h1>
          <p className="text-lg sm:text-xl text-white/95 max-w-3xl mx-auto mb-4 text-balance">
            Luxury destinations across Morocco with full care support and accessibility
          </p>
          <p className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto text-balance">
            From imperial cities to coastal escapes - each destination offers premium care coordination
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {destinations.map((dest) => (
              <div 
                key={dest.id}
                className="group rounded-2xl overflow-hidden bg-white border border-gray-200/50 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img 
                    src={dest.image || "/placeholder.svg"} 
                    alt={`${dest.city}, ${dest.country}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-[#226D68] font-semibold text-sm uppercase tracking-wider">
                      {dest.country}
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1 mb-2">
                      {dest.city}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {dest.description}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-6 pb-6 border-b border-gray-200">
                    <div className="flex items-start gap-3">
                      <span className="text-[#F0BE86] font-semibold min-w-fit">Hotel:</span>
                      <span className="text-gray-700 text-sm">{dest.hotelStandard}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-[#F0BE86] font-semibold min-w-fit">Access:</span>
                      <span className="text-gray-700 text-sm">{dest.accessibility}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-[#F0BE86] font-semibold min-w-fit">Experience:</span>
                      <span className="text-gray-700 text-sm">{dest.experience}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <Link 
                    href="/contact"
                    className="inline-block w-full text-center px-4 py-2 bg-[#226D68] text-white font-semibold rounded-lg hover:bg-[#1a5250] transition-all duration-300 hover:shadow-lg"
                  >
                    Enquire About This Destination
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F0BE86]/10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Don't see your ideal destination?
          </h2>
          <p className="text-gray-600 mb-8">
            We can arrange care support to almost any destination. Contact us to discuss your preferences.
          </p>
          <Link 
            href="/contact"
            className="inline-block px-8 py-3 bg-[#226D68] text-white font-semibold rounded-lg hover:bg-[#1a5250] transition-all duration-300 hover:shadow-lg"
          >
            Enquire Now
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
