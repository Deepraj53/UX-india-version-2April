"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"

const sponsorLogos = [
  {
    name: "Merkle",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo-Merkle-At-UXI24-ElHgxUnO5aJn78lSZfv3Ay9FKxpINf.png",
    width: 140,
  },
  {
    name: "Candescent",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Candescent-At-UXINDIA-2025-e1753173674303-UVmioPUIpigC83x5LnPF5UGObiIf5Z.png",
    width: 140,
  },
  {
    name: "JPMorgan Chase",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-jpmorgan-y1csRAdblwOv56P9quaj42wnXHFMQw.webp",
    width: 130,
  },
  {
    name: "Wongdoody",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wongdoody-at-UXINDIA24-39v9Ex86PHAXaSEuCQ1v9kVCZatXNT.png",
    width: 140,
  },
  {
    name: "Infoblox",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Infoblox-At-UXINDIA25-ezHG89cFE0aiDZM2bmpjBEo0RXvIT4.webp",
    width: 100,
  },
  {
    name: "Infiniqo",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Infiniqo-At-UXINDIA24-1024x616-1-TuNkU5ckpkKfs7o4NZVUlSHc78qia3.png",
    width: 100,
  },
  {
    name: "AND Academy",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-and-academy-51oYUBWC8u0t04UvTQZl1udDYG88tJ.webp",
    width: 100,
  },
  {
    name: "Orion Innovation",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Orion-Technologies-bIHtQuESkq3vlk3eNXO8uKQfo2jHPG.webp",
    width: 130,
  },
  {
    name: "Happening",
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo-Happening-AT-UXI24-rFYvAOVXmUsHa7yg0KPtiW7UFo5HUe.png",
    width: 100,
  },
]

export default function SponsorsSection() {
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
    <section id="sponsor" ref={sectionRef} className="bg-[#F5F0E8] py-24 md:py-32 overflow-hidden relative">
      {/* Background text */}
      <div className="absolute bottom-0 left-0 font-serif text-[16vw] text-[#0D0D0D]/[0.03] leading-none select-none pointer-events-none">
        SPONSOR
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16 items-end">
          <div>
            <span className="font-sans text-xs text-[#FF6D35] uppercase tracking-[0.25em] mb-3 block">
              Sponsorships
            </span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#0D0D0D] leading-[1.05]"
            >
              Reach India&apos;s
              <br />
              <span className="text-[#FF6D35]">design leaders.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-4"
          >
            <p className="font-sans text-base text-[#0D0D0D]/60 leading-relaxed">
              UXINDIA is where the design community gathers to learn, connect, and shape what&apos;s next. Sponsoring gives your organization direct access to design leaders, product teams, startups, and emerging talent.
            </p>
            <Link
              href="https://2026.ux-india.org/sponsor/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#FF6D35] hover:bg-[#E85520] text-white font-sans font-semibold text-base px-8 py-4 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#FF6D35]/30 mt-2"
            >
              Partner With Us
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Past partners — logo grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p className="font-sans text-xs text-[#0D0D0D]/30 uppercase tracking-[0.2em] mb-10">
            Past sponsors &amp; partners
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-10 items-center">
            {sponsorLogos.map((logo, i) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, y: 15 }}
                animate={visible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.05 }}
                className="flex items-center justify-center h-16 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  style={{ maxWidth: logo.width, height: "auto", maxHeight: 48 }}
                  className="object-contain"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
