// ============================================================
// RevenueChart — Stacked Area Chart for Revenue
// ============================================================
// Uses recharts to display subscription, one-time, and ad revenue
// over a 12-month period with animated rendering.
// Features:
// - Stacked area visualization
// - Gradient fills for each revenue stream
// - Responsive container
// - Tooltip with formatted currency values
// - Custom legend
// ============================================================

"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { getRevenueData } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"

const data = getRevenueData()

/**
 * Recharts passes these props to custom tooltip content components.
 * We define this interface manually because recharts' TooltipProps
 * omits 'active', 'payload', and 'label' (they're injected at runtime).
 */
interface ChartTooltipPayload {
  name: string
  value: number
  color: string
}

interface ChartTooltipProps {
  active?: boolean
  payload?: ChartTooltipPayload[]
  label?: string
}

/** Custom tooltip that shows formatted currency values */
function CustomTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <p className="mb-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
        {label}
      </p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-zinc-500 dark:text-zinc-400">
            {entry.name}:
          </span>
          <span className="font-semibold text-zinc-900 dark:text-zinc-50">
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  )
}

/**
 * Revenue chart showing stacked area for subscription, one-time, and ad revenue.
 * Responsive and animated.
 *
 * @example
 * <RevenueChart />
 */
export function RevenueChart() {
  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          {/* Grid */}
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="currentColor"
            className="stroke-zinc-200 dark:stroke-zinc-800"
          />

          {/* Axes */}
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "currentColor" }}
            className="text-zinc-400"
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "currentColor" }}
            className="text-zinc-400"
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
          />

          {/* Tooltip */}
          <Tooltip content={<CustomTooltip />} cursor={false} />

          {/* Legend */}
          <Legend
            wrapperStyle={{ fontSize: 13, paddingTop: 8 }}
            iconType="circle"
            iconSize={8}
          />

          {/* Revenue stream gradient definitions */}
          <defs>
            <linearGradient id="gradientSubscriptions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="gradientOneTime" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="gradientAds" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.05} />
            </linearGradient>
          </defs>

          {/* Subscriptions area */}
          <Area
            type="monotone"
            dataKey="subscriptions"
            name="Subscriptions"
            stackId="1"
            stroke="#6366f1"
            fill="url(#gradientSubscriptions)"
            strokeWidth={2}
          />
          {/* One-time area */}
          <Area
            type="monotone"
            dataKey="oneTime"
            name="One-Time"
            stackId="1"
            stroke="#8b5cf6"
            fill="url(#gradientOneTime)"
            strokeWidth={2}
          />
          {/* Ads area */}
          <Area
            type="monotone"
            dataKey="ads"
            name="Ads"
            stackId="1"
            stroke="#06b6d4"
            fill="url(#gradientAds)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
