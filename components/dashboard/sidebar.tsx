// ============================================================
// Sidebar — Dashboard Navigation Sidebar
// ============================================================
// Features:
// - Collapsible (collapsed/expanded) with smooth animation
// - Active route highlighting
// - User info section with sign-out
// - Responsive: hidden on mobile (use MobileNav instead)
// - Dark mode support
// ============================================================

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useUser, UserButton } from "@clerk/nextjs"
import { useRealtimeNotifications } from "@/hooks/use-realtime-notifications"
import {
  LayoutDashboard,
  BarChart3,
  Users,
  CreditCard,
  Settings,
  Building2,
  Receipt,
  Bell,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react"

// --- Icon mapping (string -> component) ---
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

// --- Navigation links ---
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

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

/**
 * Main sidebar navigation for the dashboard.
 * Use `collapsed` prop to control expanded/collapsed state.
 *
 * @example
 * <Sidebar collapsed={isCollapsed} onToggle={() => setIsCollapsed(v => !v)} />
 */
export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useUser()
  const { unreadCount } = useRealtimeNotifications()

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-zinc-200 bg-white transition-all duration-300 dark:border-zinc-800 dark:bg-zinc-950",
        collapsed ? "w-[72px]" : "w-64",
        "hidden lg:flex"
      )}
    >
      {/* --- Logo area --- */}
      <div
        className={cn(
          "flex h-16 items-center border-b border-zinc-200 px-4 dark:border-zinc-800",
          collapsed ? "justify-center" : "gap-3"
        )}
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white shadow-sm">
          S
        </div>
        {!collapsed && (
          <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
            SaaS<span className="text-indigo-500">Dash</span>
          </span>
        )}
      </div>

      {/* --- Navigation items --- */}
      <nav className="flex-1 space-y-1 p-3">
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
              className={cn(
                "group relative flex items-center rounded-lg text-sm font-medium transition-all duration-200",
                collapsed ? "justify-center p-3" : "gap-3 px-3 py-2.5",
                isActive
                  ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-400"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              )}
              title={collapsed ? link.label : undefined}
            >
              {isActive && !collapsed && (
                <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-indigo-500" />
              )}
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{link.label}</span>}
              {link.label === "Notifications" && unreadCount > 0 && (
                <span
                  className={cn(
                    "ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1.5 text-[11px] font-bold text-white",
                    collapsed && "absolute -right-0.5 -top-0.5"
                  )}
                >
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* --- User section (bottom of sidebar) --- */}
      <div className="border-t border-zinc-200 dark:border-zinc-800">
        {/* Collapse toggle */}
        <div className="p-3">
          <button
            onClick={onToggle}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg p-2 text-sm text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200",
              collapsed && "justify-center"
            )}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>

        {/* User info */}
        <div
          className={cn(
            "flex items-center border-t border-zinc-200 p-3 dark:border-zinc-800",
            collapsed ? "justify-center" : "gap-3"
          )}
        >
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: "h-8 w-8",
              },
            }}
          />
          {!collapsed && user && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {user.firstName || "User"}
              </p>
              <p className="truncate text-xs text-zinc-400">
                {user.primaryEmailAddress?.emailAddress || ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}
