"use client"

import { useState } from "react"
import { X, Flame } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import type { CartItem } from "@/lib/data"

interface CartSidebarProps {
  items: CartItem[]
  onClose: () => void
  onUpdate: (id: number, qty: number) => void
  onClear: () => void
}

export default function CartSidebar({ items, onClose, onUpdate, onClear }: CartSidebarProps) {
  const [showDialog, setShowDialog] = useState(false)

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  const handlePlaceOrder = () => setShowDialog(true)

  const handleConfirm = () => {
    onClear()
    setShowDialog(false)
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <motion.div
        key="cart-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-40"
        onClick={onClose}
      />

      {/* Sidebar panel */}
      <motion.div
        key="cart-panel"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.3 }}
        className="fixed right-0 top-0 h-full w-80 bg-gv-charcoal border-l border-gv-surface shadow-2xl z-50 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gv-surface">
          <h2
            className="text-white text-xl font-bold"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            YOUR ORDER
          </h2>
          <button
            onClick={onClose}
            className="text-gv-muted hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 text-gv-muted">
              <Flame size={40} className="opacity-40" />
              <p style={{ fontFamily: "Nunito Sans, sans-serif" }}>Your cart is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p
                    className="text-white text-sm font-medium truncate"
                    style={{ fontFamily: "Nunito Sans, sans-serif" }}
                  >
                    {item.name}
                  </p>
                  <p
                    className="text-gv-gold text-sm font-bold"
                    style={{ fontFamily: "Oswald, sans-serif" }}
                  >
                    Rs {(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
                {/* Qty controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdate(item.id, item.quantity - 1)}
                    className="bg-gv-surface text-white w-7 h-7 rounded flex items-center justify-center hover:bg-gv-red transition-colors text-lg leading-none"
                  >
                    −
                  </button>
                  <span className="text-white text-sm w-4 text-center" style={{ fontFamily: "Nunito Sans, sans-serif" }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdate(item.id, item.quantity + 1)}
                    className="bg-gv-surface text-white w-7 h-7 rounded flex items-center justify-center hover:bg-gv-red transition-colors text-lg leading-none"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-5 border-t border-gv-surface flex flex-col gap-3">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span
                className="text-gv-muted text-xs tracking-widest uppercase"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                Subtotal
              </span>
              <span
                className="text-gv-gold font-bold text-lg"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                Rs {subtotal.toLocaleString()}
              </span>
            </div>

            {/* Place Order */}
            <button
              onClick={handlePlaceOrder}
              className="w-full bg-gv-red text-white font-bold py-3 rounded-full hover:opacity-90 transition-opacity"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              PLACE ORDER
            </button>

            {/* Clear */}
            <button
              onClick={onClear}
              className="text-gv-muted text-xs underline text-center hover:text-white transition-colors"
              style={{ fontFamily: "Nunito Sans, sans-serif" }}
            >
              Clear Cart
            </button>
          </div>
        )}
      </motion.div>

      {/* Order Confirmed Dialog */}
      <AnimatePresence>
        {showDialog && (
          <>
            <motion.div
              key="dialog-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-[60]"
            />
            <motion.div
              key="dialog-panel"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[70] flex items-center justify-center p-6"
            >
              <div className="bg-gv-charcoal border border-gv-surface rounded-2xl shadow-2xl max-w-sm w-full p-8 flex flex-col gap-4">
                <h3
                  className="text-white text-2xl font-bold"
                  style={{ fontFamily: "Oswald, sans-serif" }}
                >
                  Order Confirmed! 🔥
                </h3>
                <p
                  className="text-gv-muted text-sm leading-relaxed"
                  style={{ fontFamily: "Nunito Sans, sans-serif" }}
                >
                  Thank you! We received your order. Our team will call you at{" "}
                  <span className="text-gv-gold font-semibold">0312 8983333</span> to confirm and
                  arrange delivery or table service.
                </p>
                <button
                  onClick={handleConfirm}
                  className="mt-2 bg-gv-red text-white font-bold py-3 rounded-full hover:opacity-90 transition-opacity"
                  style={{ fontFamily: "Oswald, sans-serif" }}
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
