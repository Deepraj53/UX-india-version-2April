import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'UXINDIA26 — Where Design Leads',
  description: "India's premier design leadership conference. Theatre talks, curated roundtables, and connections that last. Bengaluru, September 2026.",
  keywords: ['UX India', 'design conference', 'design leadership', 'UX conference India', 'Bengaluru 2026'],
  openGraph: {
    title: 'UXINDIA26 — Where Design Leads',
    description: "India's premier design leadership conference. September 2026, Bengaluru.",
    type: 'website',
  },
  themeColor: '#FF6D35',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable}`}>
      <body className="font-sans antialiased bg-[#F5F0E8] text-[#0D0D0D]">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
