// ============================================================
// Dashboard Layout — Sidebar + Header + Content Area
// ============================================================
// This layout wraps all dashboard pages and provides:
// - Collapsible sidebar navigation (desktop)
// - Mobile slide-out navigation drawer
// - Top header bar with dynamic page title
// - Responsive content area with proper spacing
// ============================================================

"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { MobileNav } from "@/components/shared/mobile-nav"

/**
 * Maps URL paths to human-readable page titles.
 * Used in the header component to show the current page name.
 */
function getPageTitle(pathname: string): string {
  // Handle nested routes by matching the first segment
  if (pathname === "/dashboard") return "Overview"
  if (pathname.startsWith("/dashboard/analytics")) return "Analytics"
  if (pathname.startsWith("/dashboard/customers")) return "Customers"
  if (pathname.startsWith("/dashboard/subscriptions")) return "Subscriptions"
  if (pathname.startsWith("/dashboard/team")) return "Team"
  if (pathname.startsWith("/dashboard/billing")) return "Billing"
  if (pathname.startsWith("/dashboard/notifications")) return "Notifications"
  if (pathname.startsWith("/dashboard/settings")) return "Settings"
  return "Dashboard"
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Sidebar collapse state (desktop)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  // Mobile nav drawer open state
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  // Current route — used for dynamic header title
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Desktop Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />

      {/* Mobile Navigation Drawer */}
      <MobileNav
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      {/* Main Content Area — adjusts margin based on sidebar state */}
      <div
        className={`transition-all duration-300 ${
          sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-64"
        }`}
      >
        {/* Header with dynamic page title */}
        <Header
          title={getPageTitle(pathname)}
          onMenuToggle={() => setMobileNavOpen(true)}
        />

        {/* Page Content */}
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
