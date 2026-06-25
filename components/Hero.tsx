"use client"

import Link from "next/link"
import { motion } from "framer-motion"

const HERO_IMG = "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=1920&q=80"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fadeUp: any = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" },
  }),
}

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Background image */}
      <img
        src={HERO_IMG}
        alt="BBQ grill fire"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/50 to-black/90" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col gap-6">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-gv-red text-sm tracking-widest uppercase"
          style={{ fontFamily: "Oswald, sans-serif" }}
        >
          Gulgasht Colony · Multan
        </motion.p>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-white font-bold text-6xl md:text-9xl leading-none uppercase"
          style={{ fontFamily: "Oswald, sans-serif" }}
        >
          Global Fire<br />
          <span className="text-gv-gold">Desi Desire</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-gv-muted text-lg max-w-xl"
          style={{ fontFamily: "Nunito Sans, sans-serif" }}
        >
          Pakistan, BBQ, Chinese &amp; Continental — Late Night until 2 AM
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-4 mt-2"
        >
          <Link
            href="/menu"
            className="bg-gv-red text-white rounded-full px-8 py-3 font-semibold hover:opacity-90 transition-all duration-300"
            style={{ fontFamily: "Nunito Sans, sans-serif" }}
          >
            View Full Menu
          </Link>
          <Link
            href="/reserve"
            className="border-2 border-gv-gold text-gv-gold rounded-full px-8 py-3 font-semibold hover:bg-gv-gold hover:text-gv-dark transition-all duration-300"
            style={{ fontFamily: "Nunito Sans, sans-serif" }}
          >
            Reserve Table
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
