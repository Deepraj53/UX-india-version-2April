"use client"

import { useEffect, useRef, useState } from "react"

const cityHighlights = [
  { icon: "✦", label: "Design culture", desc: "Bengaluru is India's design capital — home to the teams at Swiggy, PhonePe, CRED, Zepto, and dozens of product studios." },
  { icon: "✦", label: "Getting here", desc: "Kempegowda International Airport connects Bengaluru to 85+ Indian cities and 65+ international destinations." },
  { icon: "✦", label: "Stay nearby", desc: "Curated hotel blocks at Marriott, ITC Windsor, and boutique alternatives within 15 mins of the venue." },
  { icon: "✦", label: "October weather", desc: "Post-monsoon Bengaluru. Lows of 17°C, highs of 28°C. Perfect for walking design tours of the city." },
]

export default function VenueSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#0D0D0D] py-24 md:py-32 overflow-hidden relative">
      {/* Large background text */}
      <div className="absolute -bottom-8 right-0 font-serif text-[20vw] text-white/[0.02] leading-none select-none pointer-events-none whitespace-nowrap">
        BENGALURU
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-12">
          <span className="font-sans text-xs text-[#FF6D35] uppercase tracking-[0.25em] mb-3 block">
            The Venue
          </span>
          <h2
            className={`font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[1.05] transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Bengaluru.
            <br />
            <span className="text-[#FF6D35]">September 2026.</span>
          </h2>
        </div>

        {/* Main venue image */}
        <div
          className={`relative rounded-2xl overflow-hidden mb-10 h-80 md:h-96 transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <img
            src="/placeholder.svg?height=384&width=1280"
            alt="UXINDIA26 venue — Bengaluru"
            className="w-full h-full object-cover grayscale-[0.3]"
            style={{ filter: "sepia(0.1) contrast(1.05)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/70 via-transparent to-transparent" />

          {/* Venue info overlay */}
          <div className="absolute bottom-8 left-8 right-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-sans text-xs text-white/40 uppercase tracking-widest mb-1">Venue TBA</p>
                <h3 className="font-serif text-2xl md:text-3xl text-white">World-class venue · Bengaluru</h3>
                <p className="font-sans text-sm text-white/50 mt-1">Announcement coming soon — September 2026</p>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-white border border-white/30 hover:border-[#FF6D35] hover:text-[#FF6D35] px-5 py-2.5 rounded-full transition-all duration-300 flex-shrink-0"
              >
                Explore Bengaluru
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* City highlights grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cityHighlights.map((item, i) => (
            <div
              key={i}
              className={`bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 rounded-xl p-5 transition-all duration-700 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <span className="font-sans text-[#FF6D35] text-sm mb-3 block">{item.icon}</span>
              <h4 className="font-sans text-sm font-semibold text-white mb-2">{item.label}</h4>
              <p className="font-sans text-xs text-white/40 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
