"use client"

import { MapPin, Phone, Clock, Mail } from "lucide-react"
import { motion } from "framer-motion"
import { restaurant } from "@/lib/data"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const slideLeft: any = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const slideRight: any = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
}

export default function About() {
  return (
    <section id="about" className="bg-gv-charcoal py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left Column */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div>
              <p
                className="text-gv-red text-xs tracking-widest uppercase mb-3"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                Our Story
              </p>
              <h2
                className="text-white text-4xl font-bold leading-tight mb-6"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                Where Desi Meets Global
              </h2>
              <div className="flex flex-col gap-4 text-gv-muted leading-relaxed" style={{ fontFamily: "Nunito Sans, sans-serif" }}>
                <p>
                  Founded in December 2024 by MD Kashif Sajjad, Global Village BBQ was born from a
                  passion to bring authentic desi flavours together with global culinary traditions —
                  right in the heart of Gulgasht Colony, Multan.
                </p>
                <p>
                  From live-fire BBQ and slow-cooked karahis to Chinese noodles and Continental
                  classics, our menu is a celebration of flavour without borders. On our rooftop, live
                  music nights transform every meal into a memory.
                </p>
                <p>
                  Family-friendly by day and a late-night haven by night — we stay open until 2 AM so
                  you can dine on your schedule. Every dish is crafted with care, every visit designed
                  to feel like home.
                </p>
              </div>
            </div>

            {/* Info blocks */}
            <div className="flex flex-col gap-4">
              {[
                { icon: <MapPin size={18} className="text-gv-red shrink-0" />, text: restaurant.address },
                { icon: <Phone size={18} className="text-gv-red shrink-0" />, text: `${restaurant.phone} · ${restaurant.phone2}` },
                { icon: <Clock size={18} className="text-gv-red shrink-0" />, text: restaurant.hours },
                { icon: <Mail size={18} className="text-gv-red shrink-0" />, text: restaurant.email },
              ].map(({ icon, text }, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-0.5">{icon}</div>
                  <span className="text-gv-muted text-sm" style={{ fontFamily: "Nunito Sans, sans-serif" }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-col gap-10 md:pt-10"
          >
            <blockquote
              className="text-gv-gold text-4xl md:text-5xl font-bold italic leading-tight"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              "A haven for desi BBQ enthusiasts"
            </blockquote>

            {/* Stats */}
            <div className="flex gap-10">
              {[
                { num: "443", label: "Reviews" },
                { num: "4.2", label: "Rating" },
                { num: "2 AM", label: "Close" },
              ].map(({ num, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span
                    className="text-white text-3xl font-bold"
                    style={{ fontFamily: "Oswald, sans-serif" }}
                  >
                    {num}
                  </span>
                  <span
                    className="text-gv-muted text-xs tracking-widest uppercase"
                    style={{ fontFamily: "Nunito Sans, sans-serif" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Decorative accent */}
            <div className="w-20 h-1 bg-gv-red rounded-full" />

            <p className="text-gv-muted text-sm leading-relaxed" style={{ fontFamily: "Nunito Sans, sans-serif" }}>
              Whether you&apos;re celebrating a birthday, hosting a corporate dinner, or simply
              craving a late-night feast — Global Village BBQ is your destination in Multan.
              Open 7 days a week, rain or shine.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
