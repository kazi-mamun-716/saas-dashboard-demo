// ============================================================
// Home Page — Landing Page (Public)
// ============================================================
// This is the public-facing landing page.
// To redirect directly to the dashboard, replace the content
// with a redirect or use a route group.
//
// The dashboard is at app/(dashboard)/page.tsx
// ============================================================

import { Hero } from "@/components/landing/hero"

export default function Home() {
  return <Hero />
}
