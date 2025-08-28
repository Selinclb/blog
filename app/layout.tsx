import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

import { Playfair_Display } from "next/font/google"

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Magazine Blog",
  description: "A magazine-style blog with page turning animations",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} antialiased`}>
      <body className="font-playfair">{children}</body>
    </html>
  )
}
