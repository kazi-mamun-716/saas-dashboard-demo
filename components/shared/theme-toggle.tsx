// ============================================================
// ThemeToggle — Dark/Light Mode Toggle Button
// ============================================================
// Uses Tailwind's "dark" class strategy on <html>.
// Persists preference to localStorage and respects OS preference.
// ============================================================

"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useMounted } from "@/hooks/use-mounted"

type Theme = "light" | "dark"

/**
 * Theme toggle button that switches between light and dark mode.
 * Automatically detects OS preference on first visit.
 *
 * @example
 * <ThemeToggle />
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light")
  const mounted = useMounted()

  // Initialize: check localStorage → OS preference → light
  useEffect(() => {
    const stored = localStorage.getItem("theme") as Theme | null
    if (stored) {
      setTheme(stored)
      document.documentElement.classList.toggle("dark", stored === "dark")
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches
      setTheme(prefersDark ? "dark" : "light")
      document.documentElement.classList.toggle("dark", prefersDark)
    }
  }, [])

  /**
   * Toggle between light and dark mode.
   * Updates DOM class, state, and localStorage.
   */
  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light"
    setTheme(next)
    document.documentElement.classList.toggle("dark", next === "dark")
    localStorage.setItem("theme", next)
  }

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled aria-label="Loading theme">
        <div className="h-5 w-5 rounded-full bg-zinc-200 dark:bg-zinc-700" />
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="transition-colors"
    >
      {theme === "light" ? (
        <Moon className="h-5 w-5 text-zinc-600" />
      ) : (
        <Sun className="h-5 w-5 text-zinc-300" />
      )}
    </Button>
  )
}
