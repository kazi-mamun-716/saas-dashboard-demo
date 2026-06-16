// ============================================================
// Badge — Small label/tag component
// ============================================================
// Variants: default (gray), success (green), warning (yellow),
// danger (red), info (blue), purple
// ============================================================

import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "purple"

const badgeVariants: Record<BadgeVariant, string> = {
  default:
    "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  success:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
  warning:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
  danger:
    "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  info:
    "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-400",
  purple:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400",
}

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

/**
 * Badge component for status labels, tags, and counts.
 *
 * @example
 * <Badge variant="success">Active</Badge>
 * <Badge variant="warning">Pending</Badge>
 */
function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge, type BadgeVariant }
