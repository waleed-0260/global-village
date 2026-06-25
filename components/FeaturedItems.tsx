"use client"

import { Flame } from "lucide-react"
import { motion } from "framer-motion"
import { featured, type CartItem } from "@/lib/data"

interface FeaturedItemsProps {
  onAddToCart: (item: CartItem) => void
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const containerVariants: any = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const cardVariants: any = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

export default function FeaturedItems({ onAddToCart }: FeaturedItemsProps) {
  return (
    <section id="featured" className="bg-gv-dark py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="text-gv-red text-xs tracking-widest uppercase mb-3"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            Must Try
          </p>
          <h2
            className="text-white font-bold text-5xl"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            Fan Favourites
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featured.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-gv-charcoal rounded-2xl shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:shadow-gv-red/20 hover:-translate-y-1"
            >
              {/* Image with fallback */}
              <div className="relative">
                <img
                  src={`https://source.unsplash.com/featured/400x300/?${encodeURIComponent(item.imgQuery)}`}
                  alt={item.name}
                  className="w-full h-48 object-cover rounded-t-2xl"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement
                    if (fallback) fallback.style.display = "flex"
                  }}
                />
                <div
                  className="w-full h-48 bg-gv-surface rounded-t-2xl items-center justify-center text-gv-muted"
                  style={{ display: "none" }}
                >
                  <Flame size={32} />
                </div>
              </div>

              {/* Body */}
              <div className="p-4 flex flex-col gap-2 flex-1">
                <span className="bg-gv-red text-white text-xs px-2 py-0.5 rounded-full w-fit">
                  {item.tag}
                </span>
                <h3
                  className="text-white text-xl font-medium"
                  style={{ fontFamily: "Oswald, sans-serif" }}
                >
                  {item.name}
                </h3>
                <p
                  className="text-gv-muted text-sm flex-1"
                  style={{ fontFamily: "Nunito Sans, sans-serif" }}
                >
                  {item.description}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span
                    className="text-gv-gold font-bold"
                    style={{ fontFamily: "Oswald, sans-serif" }}
                  >
                    {item.price}
                  </span>
                  <button
                    onClick={() =>
                      onAddToCart({ id: item.id, name: item.name, price: item.priceNum, quantity: 1 })
                    }
                    className="bg-gv-red text-white text-sm rounded-full px-4 py-1.5 hover:opacity-90 transition-opacity"
                    style={{ fontFamily: "Nunito Sans, sans-serif" }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
