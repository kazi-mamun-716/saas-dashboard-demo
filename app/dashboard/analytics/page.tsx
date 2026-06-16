// ============================================================
// Analytics Page — Deep-Dive Metrics & Charts
// ============================================================
// Displays weekly active users comparison chart and
// conversion funnel visualization.
// ============================================================

import type { Metadata } from "next"
import { AnalyticsCharts } from "@/components/dashboard/analytics-charts"

export const metadata: Metadata = {
  title: "Analytics — SaaS Dashboard",
  description: "Deep-dive analytics with conversion funnel and user metrics.",
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Analytics
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Detailed metrics and user behavior analysis.
        </p>
      </div>

      {/* Key metrics summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Visitors", value: "84,500" },
          { label: "Conversion Rate", value: "4.97%" },
          { label: "Avg. Session", value: "4m 32s" },
          { label: "Bounce Rate", value: "32.1%" },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {metric.label}
            </p>
            <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts grid */}
      <AnalyticsCharts />
    </div>
  )
}
