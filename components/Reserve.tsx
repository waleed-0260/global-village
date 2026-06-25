"use client"

import { useState } from "react"
import { motion } from "framer-motion"

const TIME_SLOTS = [
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM",
  "10:00 PM", "11:00 PM", "12:00 AM", "1:00 AM",
]

const GUESTS = Array.from({ length: 20 }, (_, i) => i + 1)

const OCCASIONS = [
  "Casual Dining",
  "Birthday",
  "Anniversary",
  "Corporate Event",
  "Private Party",
]

const inputClass =
  "w-full bg-gv-surface border border-gv-surface text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-gv-gold transition-colors placeholder:text-gv-muted"

const selectClass =
  "w-full bg-gv-surface border border-gv-surface text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-gv-gold transition-colors"

const labelClass = "text-gv-muted text-xs uppercase tracking-wider mb-1.5 block"

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: TIME_SLOTS[6],
    guests: "2",
    occasion: OCCASIONS[0],
    requests: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reserve" className="bg-gv-dark py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          {/* Heading */}
          <div className="text-center mb-12">
            <h2
              className="text-white font-bold text-5xl mb-4"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              RESERVE YOUR TABLE
            </h2>
            <p className="text-gv-muted" style={{ fontFamily: "Nunito Sans, sans-serif" }}>
              Call us at{" "}
              <a href="tel:03128983333" className="text-gv-gold hover:underline">
                0312 8983333
              </a>{" "}
              or fill the form and we&apos;ll confirm your booking
            </p>
          </div>

          {/* Success state */}
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-900/30 border border-green-600/40 rounded-2xl p-8 text-center"
            >
              <p className="text-green-400 text-xl font-bold mb-2" style={{ fontFamily: "Oswald, sans-serif" }}>
                ✅ Reservation Request Sent!
              </p>
              <p className="text-gv-muted" style={{ fontFamily: "Nunito Sans, sans-serif" }}>
                We&apos;ll call you at your number to confirm. See you soon! 🔥
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-gv-gold text-sm underline hover:text-white transition-colors"
                style={{ fontFamily: "Nunito Sans, sans-serif" }}
              >
                Make another reservation
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Name + Phone */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} style={{ fontFamily: "Oswald, sans-serif" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className={inputClass}
                    style={{ fontFamily: "Nunito Sans, sans-serif" }}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ fontFamily: "Oswald, sans-serif" }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="03XX XXXXXXX"
                    className={inputClass}
                    style={{ fontFamily: "Nunito Sans, sans-serif" }}
                  />
                </div>
              </div>

              {/* Date + Time */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} style={{ fontFamily: "Oswald, sans-serif" }}>
                    Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    className={inputClass}
                    style={{ fontFamily: "Nunito Sans, sans-serif", colorScheme: "dark" }}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ fontFamily: "Oswald, sans-serif" }}>
                    Time
                  </label>
                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className={selectClass}
                    style={{ fontFamily: "Nunito Sans, sans-serif" }}
                  >
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guests + Occasion */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass} style={{ fontFamily: "Oswald, sans-serif" }}>
                    Number of Guests
                  </label>
                  <select
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    className={selectClass}
                    style={{ fontFamily: "Nunito Sans, sans-serif" }}
                  >
                    {GUESTS.map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 20 ? "+" : ""} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass} style={{ fontFamily: "Oswald, sans-serif" }}>
                    Occasion
                  </label>
                  <select
                    name="occasion"
                    value={form.occasion}
                    onChange={handleChange}
                    className={selectClass}
                    style={{ fontFamily: "Nunito Sans, sans-serif" }}
                  >
                    {OCCASIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className={labelClass} style={{ fontFamily: "Oswald, sans-serif" }}>
                  Special Requests
                </label>
                <textarea
                  name="requests"
                  value={form.requests}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Any dietary requirements, seating preferences, or special arrangements..."
                  className={`${inputClass} resize-none`}
                  style={{ fontFamily: "Nunito Sans, sans-serif" }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="bg-gv-red text-white font-bold rounded-full px-10 py-3 w-full hover:opacity-90 transition-opacity text-lg"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                RESERVE TABLE
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
