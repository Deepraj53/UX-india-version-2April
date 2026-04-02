"use client"


const stats = [
  { value: "90K+", label: "Community" },
  { value: "25K+", label: "Subscribers" },
  { value: "1600+", label: "Attendees" },
  { value: "400+", label: "Design Leaders" },
]

export default function SocialProofTicker() {
  return (
    <section className="bg-[#0D0D0D] overflow-hidden" style={{ paddingTop: "calc(1.5rem + 25px)", paddingBottom: "calc(1.5rem + 30px)" }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-10">

        {/* Header label */}
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-white/35">
          Built by UMO Design Foundation
        </span>

        {/* Stats grid */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-0">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <span
                className="text-white leading-none"
                style={{
                  fontFamily: "'Reckless Condensed M-TRIAL', serif",
                  fontWeight: 500,
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                {stat.value}
              </span>
              <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-white/35">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
