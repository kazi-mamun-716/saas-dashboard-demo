// ============================================================
// RecentActivity — Live Activity Feed Component
// ============================================================
// Displays a scrollable list of recent events with:
// - Type-based icons (payment, user, subscription, system)
// - Relative timestamps (e.g., "15m ago")
// - Hover highlight effect
// - Activity type color coding
// ============================================================

"use client"

import { cn } from "@/lib/utils"
import { getRecentActivity } from "@/lib/data"
import { formatRelativeTime } from "@/lib/utils"
import {
  CreditCard,
  UserPlus,
  RefreshCw,
  Server,
  type LucideIcon,
} from "lucide-react"

const activities = getRecentActivity()

/** Map activity types to icons */
const activityIcons: Record<string, LucideIcon> = {
  payment: CreditCard,
  user: UserPlus,
  subscription: RefreshCw,
  system: Server,
}

/** Map activity types to icon background colors */
const activityColors: Record<string, string> = {
  payment:
    "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
  user: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
  subscription:
    "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
  system:
    "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
}

/**
 * Recent activity feed showing the latest events.
 * Updates with new mock data on each render.
 *
 * @example
 * <RecentActivity />
 */
export function RecentActivity() {
  return (
    <div className="space-y-1">
      {activities.map((activity) => {
        const Icon = activityIcons[activity.type] || Server

        return (
          <div
            key={activity.id}
            className={cn(
              "flex items-start gap-3 rounded-lg p-3 transition-colors",
              "hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
            )}
          >
            {/* Activity type icon */}
            <div
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                activityColors[activity.type]
              )}
            >
              <Icon className="h-4 w-4" />
            </div>

            {/* Activity details */}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-zinc-700 dark:text-zinc-300">
                <span className="font-medium">{activity.user}</span>{" "}
                {activity.action}{" "}
                <span className="font-medium">{activity.target}</span>
              </p>
              <p className="mt-0.5 text-xs text-zinc-400">
                {formatRelativeTime(activity.timestamp)}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
