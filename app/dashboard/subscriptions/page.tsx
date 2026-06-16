// ============================================================
// Subscriptions Page — Plan Overview & Metrics
// ============================================================
// Shows the subscription plan breakdown with bar chart
// and revenue per plan details.
// ============================================================

import type { Metadata } from "next"
import { SubscriptionOverview } from "@/components/dashboard/subscription-overview"

export const metadata: Metadata = {
  title: "Subscriptions — SaaS Dashboard",
  description: "Subscription plan breakdown and revenue analysis.",
}

export default function SubscriptionsPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Subscriptions
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Overview of your subscription plans and revenue.
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Subscribers", value: "24,563" },
          { label: "Monthly Recurring Revenue", value: "$128,430" },
          { label: "Avg. Revenue Per User", value: "$42.80" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {stat.label}
            </p>
            <p className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Plan breakdown */}
      <SubscriptionOverview />
    </div>
  )
}
