// ============================================================
// Root Layout — App-wide HTML, Clerk, Fonts & Body Configuration
// ============================================================
// Sets up:
// - ClerkProvider for authentication (wraps entire app)
// - Geist fonts (sans + mono)
// - Dark mode class support on <html>
// - Default metadata (title, description)
// ============================================================

import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ClerkProvider } from "@clerk/nextjs"
import "./globals.css"

// Geist Sans font (primary UI font)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

// Geist Mono font (for code snippets)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "SaaS Dashboard — Modern Analytics",
  description:
    "A modern, responsive SaaS analytics dashboard built with Next.js, React, and Tailwind CSS. Features revenue charts, customer management, subscription analytics, and authentication.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider
      // Customize appearance to match the dashboard theme
      appearance={{
        variables: {
          colorPrimary: "#6366f1",
          colorBackground: "#ffffff",
          borderRadius: "0.75rem",
          fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
        },
        elements: {
          formButtonPrimary:
            "bg-indigo-600 hover:bg-indigo-700 shadow-sm",
          card: "shadow-lg",
          headerTitle: "text-xl font-bold",
          headerSubtitle: "text-zinc-500",
          socialButtonsBlockButton:
            "border border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800",
        },
      }}
    >
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        suppressHydrationWarning
      >
        <body className="min-h-full font-sans">{children}</body>
      </html>
    </ClerkProvider>
  )
}
