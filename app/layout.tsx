import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Mohamed Ali - MERN Stack Developer & AI Engineer",
  description: " Software Engineer specializing in the MERN Stack , NextJs (MongoDB, Express.js, React, Node.js) with strong expertise in building modern, scalable, and high-performance web applications. Skilled at developing interactive user interfaces with React and robust backend services using Node.js and Express, while efficiently managing databases with MongoDB.",
  generator: "v0.app",
  icons: {
    icon: '/main.jpg', // Simple favicon
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased scroll-smooth`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
