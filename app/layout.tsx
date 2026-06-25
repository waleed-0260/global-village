import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Global Village BBQ | Multan",
  description: "Global Fire · Desi Desire — Pakistan, BBQ, Chinese & Continental. Late Night until 2 AM. Bata Chowk, Gulgasht Colony, Multan.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;700&family=Nunito+Sans:wght@300;400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full antialiased" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
