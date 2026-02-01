"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Hero from "@/components/Hero"

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const { scrollY } = useScroll()
  const hallOfFameY = useTransform(scrollY, [0, 1200], [0, 120])

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen flex flex-col dark bg-transparent text-gray-100">
      <main className="flex-1 z-10">
        <Hero />
        <section className="container mx-auto px-4 -pb-16 -mt-24 relative z-30 snap-start">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center relative">
            <div className="surface-card rounded-xl px-6 py-10 md:px-10 md:py-14">
              <p className="eyebrow mb-4">THIS IS DIH</p>
              <h3 className="section-title text-2xl sm:text-3xl md:text-4xl mb-4">
                A premium league experience, built for competitive play
              </h3>
              <p className="section-subtitle">
                Live standings, polished match tracking, and a streamlined registration flow.
              </p>
            </div>
          </div>
        </section>
        <section className="px-4 pb-24 -mt-10 snap-start">
          <div className="relative overflow-hidden rounded-xl min-h-[80vh] sm:min-h-[85vh]">
            <motion.div
              className="absolute inset-0"
              style={{ y: hallOfFameY }}
              aria-hidden="true"
            >
              <div
                className="absolute inset-0 bg-cover bg-center scale-[1.04]"
                style={{ backgroundImage: "url('/pipemytipteampic.jpeg')" }}
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
            <div className="absolute inset-x-0 -top-12 h-20 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
            <div className="relative z-10 container mx-auto px-6 py-16 lg:py-24">
              <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div className="space-y-6">
                  <p className="eyebrow">Hall of Fame</p>
                  <h3 className="section-title text-3xl sm:text-4xl">
                    2025 Champions
                  </h3>
                  <p className="section-subtitle">
                    The teams that defined the season and set the bar for the league.
                  </p>
                  <div className="surface-card rounded-xl px-6 py-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-white/60 mb-2">
                          Champions
                        </p>
                        <h4 className="text-2xl text-white font-semibold">
                          Pipe My Tip
                        </h4>
                        <p className="text-sm text-white/60 mt-2">
                          Winners of DIH Volleyball Summer ’25
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                          Prize
                        </p>
                        <p className="text-2xl text-blue-300 font-semibold">$159</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
