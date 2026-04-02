import Nav from "@/components/nav"
import Hero from "@/components/hero"
import SocialProofTicker from "@/components/social-proof-ticker"
import MarqueeBanner from "@/components/marquee-banner"
import ConferenceShiftSection from "@/components/conference-shift-section"
import AboutSection from "@/components/about-section"
import SpeakersSection from "@/components/speakers-section"
import VideoSection from "@/components/video-section"
import TestimonialsSection from "@/components/testimonials-section"
import SponsorsSection from "@/components/sponsors-section"
import CommunitySection from "@/components/community-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <SocialProofTicker />
      <MarqueeBanner />
      <ConferenceShiftSection />
      <AboutSection />
      <SpeakersSection />
      <VideoSection />
      <TestimonialsSection />
      <SponsorsSection />
      <CommunitySection />
      <Footer />
    </main>
  )
}
