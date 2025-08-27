import type React from "react"
import type { Metadata, Viewport } from "next"
import { Comic_Neue } from "next/font/google"
import "./globals.css"

const comicNeue = Comic_Neue({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Birthday Surprise",
  description: "A special birthday surprise just for you",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${comicNeue.className} overflow-x-hidden`}>{children}</body>
    </html>
  )
}
