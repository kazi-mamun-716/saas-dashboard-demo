// ============================================================
// Overview Dashboard — Main Page
// ============================================================
// Displays:
// - 4 stat cards in a responsive grid (MRR, Users, Churn, ARPU)
// - Revenue chart (stacked area chart — 12 months)
// - Recent activity feed (sidebar widget)
// ============================================================

"use client"

import { useUser } from "@clerk/nextjs"
import { StatCard } from "@/components/dashboard/stat-card"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { getStatCards } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  const { user } = useUser()
  const statCards = getStatCards()

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Welcome back, {user?.firstName || "there"} 👋
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Here&apos;s what&apos;s happening with your business today.
        </p>
      </div>

      {/* Stat cards — responsive grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      {/* Charts & Activity — 2/3 + 1/3 layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue Chart — takes 2 columns */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Monthly revenue breakdown by source
              </p>
            </CardHeader>
            <CardContent>
              <RevenueChart />
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity — takes 1 column */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
