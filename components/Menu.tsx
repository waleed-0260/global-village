"use client"

import { useState } from "react"
import { UtensilsCrossed } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { menuCategories, type CartItem } from "@/lib/data"

interface MenuProps {
  onAddToCart: (item: CartItem) => void
}

export default function Menu({ onAddToCart }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].category)

  const currentItems =
    menuCategories.find((c) => c.category === activeCategory)?.items ?? []

  return (
    <section id="menu" className="bg-gv-charcoal py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2
            className="text-white font-bold text-5xl"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            THE MENU
          </h2>
        </motion.div>

        {/* Category tabs */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-10 scrollbar-hide">
          {menuCategories.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat.category
                  ? "bg-gv-red text-white"
                  : "border border-gv-surface text-gv-muted hover:border-gv-muted hover:text-white"
              }`}
              style={{ fontFamily: "Nunito Sans, sans-serif" }}
            >
              <span>{cat.emoji}</span>
              <span>{cat.category}</span>
            </button>
          ))}
        </div>

        {/* Items grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {currentItems.map((item) => (
              <div
                key={item.id}
                className="bg-gv-surface rounded-2xl shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image with fallback */}
                <div className="relative">
                  <img
                    src={`https://source.unsplash.com/featured/400x280/?${encodeURIComponent(item.imgQuery)}`}
                    alt={item.name}
                    className="w-full h-44 object-cover rounded-t-2xl"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement
                      if (fallback) fallback.style.display = "flex"
                    }}
                  />
                  <div
                    className="w-full h-44 bg-gv-charcoal rounded-t-2xl items-center justify-center text-gv-muted"
                    style={{ display: "none" }}
                  >
                    <UtensilsCrossed size={32} />
                  </div>
                </div>

                {/* Card body */}
                <div className="p-4 flex flex-col gap-1.5 flex-1">
                  <h3
                    className="text-white font-medium leading-tight"
                    style={{ fontFamily: "Oswald, sans-serif" }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-gv-muted text-xs leading-relaxed line-clamp-2 flex-1"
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
                      className="bg-gv-red text-white text-xs rounded-full px-3 py-1 hover:opacity-90 transition-opacity"
                      style={{ fontFamily: "Nunito Sans, sans-serif" }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
