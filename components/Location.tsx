"use client"

import { MapPin, Phone, Clock, Mail, Music } from "lucide-react"
import { motion } from "framer-motion"
import { restaurant } from "@/lib/data"

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
    </svg>
  )
}

export default function Location() {
  return (
    <section id="location" className="bg-gv-charcoal py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2
            className="text-white font-bold text-5xl"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            FIND US
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid md:grid-cols-2 gap-12 items-start"
        >
          {/* Left: Info */}
          <div className="flex flex-col gap-6">
            {/* Contact info */}
            <div className="flex flex-col gap-4">
              {[
                {
                  icon: <MapPin size={18} className="text-gv-red shrink-0 mt-0.5" />,
                  content: <span>{restaurant.address}</span>,
                },
                {
                  icon: <Phone size={18} className="text-gv-red shrink-0" />,
                  content: (
                    <div className="flex flex-col gap-0.5">
                      <a href={`tel:${restaurant.phone.replace(/\s/g, "")}`} className="hover:text-gv-gold transition-colors">
                        {restaurant.phone}
                      </a>
                      <a href={`tel:${restaurant.phone2.replace(/\s/g, "")}`} className="hover:text-gv-gold transition-colors">
                        {restaurant.phone2}
                      </a>
                    </div>
                  ),
                },
                {
                  icon: <Clock size={18} className="text-gv-red shrink-0" />,
                  content: <span>{restaurant.hours}</span>,
                },
                {
                  icon: <Mail size={18} className="text-gv-red shrink-0" />,
                  content: (
                    <a href={`mailto:${restaurant.email}`} className="hover:text-gv-gold transition-colors">
                      {restaurant.email}
                    </a>
                  ),
                },
                {
                  icon: <Music size={18} className="text-gv-red shrink-0" />,
                  content: <span>Live music on our rooftop — watch our socials for event nights</span>,
                },
              ].map(({ icon, content }, i) => (
                <div key={i} className="flex items-start gap-3 text-gv-muted text-sm" style={{ fontFamily: "Nunito Sans, sans-serif" }}>
                  {icon}
                  {content}
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href={restaurant.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gv-muted hover:text-gv-gold transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={restaurant.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gv-muted hover:text-gv-gold transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={restaurant.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gv-muted hover:text-gv-gold transition-colors"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {/* Right: Map */}
          <div className="rounded-2xl overflow-hidden border border-gv-surface">
            <iframe
              src="https://maps.google.com/maps?q=Bata+Chowk+Gulgasht+Colony+Multan&output=embed"
              className="w-full h-80 border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Global Village BBQ Location"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
