// ============================================================
// Header — Top Navigation Bar for Dashboard
// ============================================================
// Features:
// - Mobile menu toggle button
// - Theme toggle (dark/light)
// - Clerk UserButton (sign-out, manage account)
// - Responsive design
// ============================================================

"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { UserButton, useUser } from "@clerk/nextjs"
import { Menu } from "lucide-react"

interface HeaderProps {
  /** Called when the mobile menu toggle button is clicked */
  onMenuToggle?: () => void
  /** Page title shown in the header */
  title?: string
}

/**
 * Top header bar for the dashboard layout.
 * Shows user info, theme toggle, and Clerk UserButton.
 *
 * @example
 * <Header title="Overview" onMenuToggle={() => setMobileOpen(true)} />
 */
export function Header({ onMenuToggle, title }: HeaderProps) {
  const { user } = useUser()

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/80 px-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/80 lg:px-6"
      )}
    >
      {/* Left section: menu toggle + title */}
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle — only visible on small screens */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuToggle}
          aria-label="Toggle mobile menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
        {/* Page title */}
        <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          {title}
        </h1>
      </div>

      {/* Right section: theme toggle + user menu */}
      <div className="flex items-center gap-3">
        <ThemeToggle />

        {/* Clerk UserButton — shows avatar, sign-out, manage account */}
        <div className="flex items-center gap-2">
          {/* Show user name on larger screens */}
          {user?.firstName && (
            <span className="hidden text-sm font-medium text-zinc-700 dark:text-zinc-300 sm:block">
              {user.firstName}
            </span>
          )}
          <UserButton
            userProfileMode="navigation"
            userProfileUrl="/user-profile"
            appearance={{
              elements: {
                userButtonAvatarBox: "h-9 w-9 ring-2 ring-transparent transition-all hover:ring-indigo-400",
                userButtonPopoverCard: "shadow-xl border border-zinc-200 dark:border-zinc-800",
                userButtonPopoverActionButton: "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800",
              },
            }}
          />
        </div>
      </div>
    </header>
  )
}
