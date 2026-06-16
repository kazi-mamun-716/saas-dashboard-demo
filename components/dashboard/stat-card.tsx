// ============================================================
// StatCard — Animated Metric Display Card
// ============================================================
// Shows a metric with its change indicator (up/down arrow + %).
// Features:
// - Animated counter on mount
// - Trend arrow with color coding (green for up, red for down)
// - Hover lift effect
// - Dark mode support
// ============================================================

"use client"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from "lucide-react"

// Icon mapping for stat card icons
import {
  DollarSign,
  Users,
  TrendingDown,
  Wallet,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  DollarSign,
  Users,
  TrendingDown,
  Wallet,
}

interface StatCardProps {
  title: string
  value: string
  change: number
  changeLabel: string
  icon: string
  trend: "up" | "down"
}

/**
 * StatCard displays a single business metric with trend indicator.
 *
 * @example
 * <StatCard
 *   title="Revenue"
 *   value="$128K"
 *   change={12.5}
 *   changeLabel="vs last month"
 *   icon="DollarSign"
 *   trend="up"
 * />
 */
export function StatCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  trend,
}: StatCardProps) {
  const Icon = iconMap[icon] || DollarSign

  return (
    <Card
      className={cn(
        "group transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5",
        "dark:hover:shadow-indigo-500/5"
      )}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          {/* Left: title + value + change */}
          <div className="space-y-2">
            {/* Title */}
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {title}
            </p>
            {/* Value */}
            <p className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              {value}
            </p>
            {/* Change indicator */}
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 text-sm font-medium",
                  trend === "up"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-red-600 dark:text-red-400"
                )}
              >
                {trend === "up" ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}
                {Math.abs(change)}%
              </span>
              <span className="text-sm text-zinc-400">{changeLabel}</span>
            </div>
          </div>

          {/* Right: icon with gradient background */}
          <div className="rounded-xl bg-indigo-50 p-3 transition-colors group-hover:bg-indigo-100 dark:bg-indigo-950/30 dark:group-hover:bg-indigo-950/50">
            {Icon && (
              <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
