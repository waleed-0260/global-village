"use client"

import Navbar from "@/components/Navbar"
import About from "@/components/About"
import Footer from "@/components/Footer"

export default function AboutPage() {
  return (
    <>
      <Navbar cartCount={0} onCartClick={() => {}} />
      <div className="pt-24 bg-gv-dark min-h-screen">
        <div className="text-center py-20 bg-gv-charcoal">
          <p
            className="text-gv-red text-xs tracking-widest uppercase mb-3"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            Our Story
          </p>
          <h1
            className="text-white text-6xl font-bold"
            style={{ fontFamily: "Oswald, sans-serif" }}
          >
            ABOUT US
          </h1>
        </div>
        <About />
      </div>
      <Footer />
    </>
  )
}
