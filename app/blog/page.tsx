'use client'

import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: "Accessible Travel: What You Need to Know",
      excerpt: "A comprehensive guide to planning accessible trips with proper support and care coordination.",
      category: "Travel Tips",
      date: "January 15, 2025",
      image: "/s.jpeg",
      slug: "accessible-travel-guide"
    },
    {
      id: 2,
      title: "Senior Care While Traveling: Best Practices",
      excerpt: "Learn how to maintain health and wellness while enjoying international travel experiences.",
      category: "Senior Care",
      date: "January 12, 2025",
      image: "/wc.jpeg",
      slug: "senior-care-travel"
    },
    {
      id: 3,
      title: "Europe's Most Accessible Destinations 2025",
      excerpt: "Explore the top European cities offering excellent accessibility and premium travel experiences.",
      category: "Destinations",
      date: "January 10, 2025",
      image: "/car.jpeg",
      slug: "europe-accessible-destinations"
    },
    {
      id: 4,
      title: "Medical Tourism: Care Services Abroad",
      excerpt: "Everything you need to know about receiving medical care and treatment while traveling.",
      category: "Medical Support",
      date: "January 8, 2025",
      image: "/hotel.jpeg",
      slug: "medical-tourism-care"
    },
    {
      id: 5,
      title: "Mobility Aids & Accessibility: Planning Ahead",
      excerpt: "Tips for traveling with mobility aids and ensuring venue accessibility before you arrive.",
      category: "Accessibility",
      date: "January 5, 2025",
      image: "/cares.jpeg",
      slug: "mobility-aids-planning"
    },
    {
      id: 6,
      title: "The Benefits of Supported Travel for Recovery",
      excerpt: "How structured support and professional care enhance recovery experiences while traveling.",
      category: "Wellness",
      date: "January 1, 2025",
      image: "/wheelshaire.jpeg",
      slug: "supported-travel-recovery"
    },
  ]

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section with Background Image */}
      <section 
        className="relative w-full h-[450px] sm:h-[500px] md:h-[600px] mt-0 overflow-hidden flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: 'url("/hotels.jpeg")',
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 text-balance">
            Travel Insights & Care Tips
          </h1>
          <p className="text-lg sm:text-xl text-white/95 max-w-3xl mx-auto text-balance">
            Expert guidance on accessible travel, senior care, and wellness experiences 
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article 
                key={article.id}
                className="group rounded-xl overflow-hidden bg-white border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                {/* Image */}
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img 
                    src={article.image || "/placeholder.svg"} 
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-semibold text-[#226D68] uppercase tracking-wider bg-[#226D68]/10 px-3 py-1 rounded-full">
                        {article.category}
                      </span>
                      <span className="text-xs text-gray-500">{article.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#226D68] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Read More Link */}
                  <div className="mt-auto pt-6 border-t border-gray-200">
                    <Link 
                      href={`/blog/${article.slug}`}
                      className="inline-flex items-center text-[#226D68] font-semibold text-sm hover:text-[#1a5250] transition-colors group/link"
                    >
                      Read Article
                      <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#226D68]/5">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Stay Updated on Travel & Care Tips
          </h2>
          <p className="text-gray-600 mb-8">
            Get our latest insights delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Your email address"
              className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#226D68]"
            />
            <button className="px-6 py-3 bg-[#226D68] text-white font-semibold rounded-lg hover:bg-[#1a5250] transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
