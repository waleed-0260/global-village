"use client"

import Navbar from "@/components/Navbar"
import Reserve from "@/components/Reserve"
import Footer from "@/components/Footer"

export default function ReservePage() {
  return (
    <>
      <Navbar cartCount={0} onCartClick={() => {}} />
      <div className="pt-24 bg-gv-dark min-h-screen">
        <Reserve />
      </div>
      <Footer />
    </>
  )
}
