import type React from "react"
import type { Metadata } from "next"
import { Bebas_Neue, Manrope } from "next/font/google"
import "./globals.css"
import { SiteLogo } from "@/components/SiteLogo"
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
  title: "The DIH Cup | August 7 at Preston Meadow",
  description:
    "The DIH Cup is a one-night 5v5 soccer tournament on August 7 at Preston Meadow, featuring a $250+ grand prize and limited team spots.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.className} ${bebas.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <SiteLogo />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
