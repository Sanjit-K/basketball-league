import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Bebas_Neue, Manrope } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
})

export const metadata: Metadata = {
  title: "Dallas International Hoopers",
  description: "Join our basketball community in Dallas. Games every Friday at Russell Creek Park."
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.className} ${bebas.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Link
            href="/"
            className="fixed right-4 top-4 z-50 w-40 h-12 sm:w-56 sm:h-16"
            aria-label="Dallas International Hoopers"
          >
            <Image
              src="/logodih.png"
              alt="Dallas International Hoopers Logo"
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </Link>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
