// ============================================================
// LoadingSkeleton — Shimmer Loading Placeholders
// ============================================================
// Provides skeleton placeholders for:
// - Stat cards (grid of 4)
// - Charts (full-width rectangle)
// - Tables (rows with columns)
// - Form fields
// ============================================================

import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

/** Base shimmer animation element */
function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800",
        className
      )}
    />
  )
}

/**
 * Loads 4 stat card skeletons in a responsive grid.
 */
export function StatCardSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-6">
            <div className="space-y-3">
              <SkeletonBlock className="h-4 w-28" />
              <SkeletonBlock className="h-8 w-32" />
              <SkeletonBlock className="h-4 w-20" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

/**
 * Full-width chart skeleton placeholder.
 */
export function ChartSkeleton() {
  return (
    <Card>
      <CardHeader>
        <SkeletonBlock className="h-5 w-40" />
        <SkeletonBlock className="h-4 w-56" />
      </CardHeader>
      <CardContent>
        <SkeletonBlock className="h-[300px] w-full" />
      </CardContent>
    </Card>
  )
}

/**
 * Table skeleton with header and multiple rows.
 */
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <Card>
      <CardHeader>
        <SkeletonBlock className="h-5 w-32" />
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-0">
          {/* Header */}
          <div className="flex gap-6 border-b border-zinc-200 px-6 py-3 dark:border-zinc-800">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonBlock key={i} className="h-4 flex-1" />
            ))}
          </div>
          {/* Rows */}
          {Array.from({ length: rows }).map((_, i) => (
            <div
              key={i}
              className="flex gap-6 border-b border-zinc-100 px-6 py-4 dark:border-zinc-800/50"
            >
              {Array.from({ length: 4 }).map((_, j) => (
                <SkeletonBlock
                  key={j}
                  className={cn("h-4 flex-1", j === 0 ? "max-w-[160px]" : "")}
                />
              ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Full page dashboard skeleton (used in loading.tsx).
 */
export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <StatCardSkeleton />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartSkeleton />
        </div>
        <Card>
          <CardHeader>
            <SkeletonBlock className="h-5 w-36" />
          </CardHeader>
          <CardContent className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <SkeletonBlock className="h-9 w-9 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <SkeletonBlock className="h-3.5 w-36" />
                  <SkeletonBlock className="h-3 w-20" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
