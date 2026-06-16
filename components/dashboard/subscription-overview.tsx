// ============================================================
// SubscriptionOverview — Plan Breakdown with Bar Chart
// ============================================================
// Shows:
// - A bar chart of users by plan tier
// - Plan comparison table (Free, Pro, Enterprise)
// - Total revenue per plan
// ============================================================

"use client"

import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getSubscriptionPlans } from "@/lib/data"
import { formatCurrency, formatCompactNumber } from "@/lib/utils"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"

const plans = getSubscriptionPlans()

/** Custom tooltip for the bar chart */
function PlanTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ name: string; value: number; payload: { name: string; users: number; revenue: number; color: string } }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const data = payload[0].payload
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <p className="font-medium text-zinc-900 dark:text-zinc-50">{data.name}</p>
      <p className="text-sm text-zinc-500">
        Users:{" "}
        <span className="font-semibold text-zinc-900 dark:text-zinc-50">
          {formatCompactNumber(data.users)}
        </span>
      </p>
      <p className="text-sm text-zinc-500">
        Revenue:{" "}
        <span className="font-semibold text-zinc-900 dark:text-zinc-50">
          {formatCurrency(data.revenue)}
        </span>
      </p>
    </div>
  )
}

/**
 * Subscription plan overview with bar chart.
 *
 * @example
 * <SubscriptionOverview />
 */
export function SubscriptionOverview() {
  const totalUsers = plans.reduce((sum, p) => sum + p.users, 0)
  const totalRevenue = plans.reduce((sum, p) => sum + p.revenue, 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Subscription Plans</CardTitle>
          <p className="text-sm text-zinc-500">
            {formatCompactNumber(totalUsers)} total users
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Bar chart */}
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={plans} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
                className="text-zinc-400"
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                className="text-zinc-400"
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => formatCompactNumber(v)}
              />
              <Tooltip content={<PlanTooltip />} cursor={{ fill: "rgba(0,0,0,0.05)" }} />
              <Bar
                dataKey="users"
                name="Users"
                radius={[6, 6, 0, 0]}
                barSize={48}
              >
                {/* Use Cell to assign individual colors to each bar */}
                {plans.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Plan details list */}
        <div className="space-y-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "flex items-center justify-between rounded-lg p-3 transition-colors",
                "hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              )}
            >
              <div className="flex items-center gap-3">
                {/* Color dot indicator */}
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: plan.color }}
                />
                <div>
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {plan.name}
                  </p>
                  <p className="text-xs text-zinc-400">
                    ${plan.price}/month
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {formatCurrency(plan.revenue)}
                </p>
                <p className="text-xs text-zinc-400">
                  {formatCompactNumber(plan.users)} users
                </p>
              </div>
            </div>
          ))}

          {/* Total row */}
          <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-700 dark:bg-zinc-800/50">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Total
            </p>
            <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
              {formatCurrency(totalRevenue)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
