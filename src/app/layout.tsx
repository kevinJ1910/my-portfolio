import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import LiquidBackground from "@/components/ui/LiquidBackground"
import { ThemeProvider } from "@/components/ui/ThemeProvider"
import { MotionProvider } from "@/components/providers/MotionProvider"
import LiquidGlassFilter from "@/components/ui/LiquidGlassFilter"
import ScrollProgress from "@/components/ui/ScrollProgress"
import "./globals.css"

// Geist fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

// Geist mono font
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

// Metadata
export const metadata: Metadata = {
  title: { 
    default: "Kevin Jordan | Software Developer", 
    template: "%s | Kevin Jordan" 
  },
  description: "Portfolio of Kevin Jordan, Systems Engineering student at Universidad del Valle and Software Developer Intern at Gane in Cali, Colombia. Python, FastAPI, Angular, React, Next.js and PostgreSQL.",
  keywords: ["Kevin Jordan", "Software Developer", "Frontend Developer", "Systems Engineer", "Portfolio", "React", "Next.js", "TypeScript", "Angular", "FastAPI", "Python", "PostgreSQL", "Universidad del Valle", "Cali", "Colombia"],
  authors: [{ name: "Kevin Jordan" }],
  creator: "Kevin Jordan",
  openGraph: {
    type: "website",
    locale: "en_CO",
    title: "Kevin Jordan | Software Developer",
    description: "Software Developer Portfolio",
    siteName: "Kevin Jordan Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kevin Jordan Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Jordan | Software Developer",
    description: "Software Developer Portfolio",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
}

// Root layout
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      {/* Body */}
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider>
          <MotionProvider>
            <LiquidGlassFilter />
            <ScrollProgress />
            <LiquidBackground />
            <div className="relative" style={{ zIndex: 1 }}>
              <Navbar />
              {children}
              <Footer />
            </div>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
