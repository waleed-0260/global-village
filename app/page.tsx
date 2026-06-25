"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import FeaturedItems from "@/components/FeaturedItems"
import Menu from "@/components/Menu"
import Location from "@/components/Location"
import Footer from "@/components/Footer"
import CartSidebar from "@/components/CartSidebar"
import type { CartItem } from "@/lib/data"

export default function Home() {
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
      <Hero />
      <About />
      <FeaturedItems onAddToCart={addToCart} />
      <Menu onAddToCart={addToCart} />
      <Location />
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
