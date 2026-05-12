"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 800], [0, 140]);

  return (
    <section className="relative overflow-hidden min-h-screen -mt-16 flex items-center snap-start">
      <motion.div
        className="absolute inset-0"
        style={{ y: backgroundY }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{ backgroundImage: "url('/bg_photo.png')" }}
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/70" />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 translate-x-1/3 rounded-full bg-indigo-500/20 blur-[120px]" />
      </div>
      <div className="container mx-auto px-4 py-24 relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
        >
          <div>
            <motion.p className="eyebrow mb-6" variants={itemVariants}>
              2026 Volleyball Season
            </motion.p>
            <motion.h2
              className="display-title mb-6 text-left md:text-left"
              variants={itemVariants}
            >
              Play the 2026
              <br />
              DIH Volleyball League
            </motion.h2>

            <motion.p
              className="text-base md:text-lg text-white/70 mb-8 max-w-2xl text-left"
              variants={itemVariants}
            >
              A one-day tournament at Russell Creek Park. 16 teams of 6+. $3/member.
              Sign up now to secure your spot — date TBA, payment collected after finalization.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-start">
              <Link
                href="https://tinyurl.com/dih2026"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-400 px-6 py-3 text-xs uppercase tracking-[0.35em] text-white font-semibold transition-colors"
              >
                Sign Up Now
              </Link>
            </motion.div>
          </div>

          <motion.aside
            variants={itemVariants}
            className="surface-panel rounded-lg px-6 py-8 text-left lg:justify-self-end"
          >
            <p className="eyebrow mb-4">Tournament Details</p>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <span className="text-white/40 uppercase tracking-widest text-[10px] pt-0.5 shrink-0">Where</span>
                <span>Russell Creek Park</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white/40 uppercase tracking-widest text-[10px] pt-0.5 shrink-0">When</span>
                <span>Date TBA — Summer 2026</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white/40 uppercase tracking-widest text-[10px] pt-0.5 shrink-0">Format</span>
                <span>One day · 16 teams of 6+</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-white/40 uppercase tracking-widest text-[10px] pt-0.5 shrink-0">Cost</span>
                <span>$3 / member (pay after date confirmed)</span>
              </li>
            </ul>
            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/40 mb-2">Follow Us</p>
              <Link
                href="https://www.instagram.com/dallas.international.hoopers/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-[0.35em] text-white/60 hover:text-white"
              >
                @dallas.international.hoopers
              </Link>
            </div>
          </motion.aside>


        </motion.div>
      </div>
    </section>
  );
}
