"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import Navbar from "@/components/Navbar"
import Menu from "@/components/Menu"
import Footer from "@/components/Footer"
import CartSidebar from "@/components/CartSidebar"
import type { CartItem } from "@/lib/data"

export default function MenuPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const updateCart = (id: number, qty: number) => {
    setCart((prev) =>
      qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i))
    )
  }

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <>
      <Navbar cartCount={totalItems} onCartClick={() => setCartOpen(true)} />
      <div className="pt-24 bg-gv-dark min-h-screen">
        <div className="text-center py-20">
          <p
            className="text-gv-red tracking-widest text-xs uppercase mb-3"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            Explore
          </p>
          <h1
            className="text-white text-6xl font-bold"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            OUR MENU
          </h1>
        </div>
        <Menu onAddToCart={addToCart} />
      </div>
      <Footer />
      <AnimatePresence>
        {cartOpen && (
          <CartSidebar
            items={cart}
            onClose={() => setCartOpen(false)}
            onUpdate={updateCart}
            onClear={() => setCart([])}
          />
        )}
      </AnimatePresence>
    </>
  )
}
