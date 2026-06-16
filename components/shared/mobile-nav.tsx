// ============================================================
// MobileNav — Mobile Slide-out Navigation
// ============================================================
// Animated overlay menu that slides in from the left on mobile.
// Shows navigation links + current user info.
// ============================================================

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useUser, UserButton } from "@clerk/nextjs"
import { useRealtimeNotifications } from "@/hooks/use-realtime-notifications"
import { X, LayoutDashboard, BarChart3, Users, CreditCard, Settings, Building2, Receipt, Bell, type LucideIcon } from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  BarChart3,
  Users,
  CreditCard,
  Settings,
  Building2,
  Receipt,
  Bell,
}

const navLinks = [
  { label: "Overview", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3" },
  { label: "Customers", href: "/dashboard/customers", icon: "Users" },
  { label: "Subscriptions", href: "/dashboard/subscriptions", icon: "CreditCard" },
  { label: "Team", href: "/dashboard/team", icon: "Building2" },
  { label: "Billing", href: "/dashboard/billing", icon: "Receipt" },
  { label: "Notifications", href: "/dashboard/notifications", icon: "Bell" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
]

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

/**
 * Mobile slide-out navigation drawer.
 * Animates in from the left when `open` is true.
 *
 * @example
 * <MobileNav open={isOpen} onClose={() => setIsOpen(false)} />
 */
export function MobileNav({ open, onClose }: MobileNavProps) {
  const pathname = usePathname()
  const { user } = useUser()
  const { unreadCount } = useRealtimeNotifications()

  return (
    <>
      {/* Backdrop overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Slide-out panel */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-zinc-200 bg-white transition-transform duration-300 ease-in-out dark:border-zinc-800 dark:bg-zinc-950 lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header with close button */}
        <div className="flex h-16 items-center justify-between border-b border-zinc-200 px-4 dark:border-zinc-800">
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
            SaaS<span className="text-indigo-500">Dash</span>
          </span>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close menu">
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 p-4">
          {navLinks.map((link) => {
            const Icon = iconMap[link.icon]
            const isActive =
              link.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(link.href)

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{link.label}</span>
                {link.label === "Notifications" && unreadCount > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1.5 text-[11px] font-bold text-white">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* User section */}
        <div className="flex items-center gap-3 border-t border-zinc-200 p-4 dark:border-zinc-800">
          <UserButton />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {user?.firstName || "User"}
            </p>
            <p className="truncate text-xs text-zinc-400">
              {user?.primaryEmailAddress?.emailAddress || ""}
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
