// ============================================================
// AnalyticsCharts — Deep-Dive Analytics Visualizations
// ============================================================
// Includes:
// - Weekly active users (bar chart with comparison)
// - Conversion funnel (bar chart)
// - Key metrics overview cards
// ============================================================

"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { formatCompactNumber } from "@/lib/utils"
import { getWeeklyActiveUsers, getFunnelData } from "@/lib/data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const weeklyData = getWeeklyActiveUsers()
const funnelData = getFunnelData()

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

/** Tooltip for weekly active users chart */
function WeeklyTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <p className="mb-1 text-sm font-medium text-zinc-600 dark:text-zinc-300">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-zinc-500 dark:text-zinc-400">{entry.name}:</span>
          <span className="font-semibold text-zinc-900 dark:text-zinc-50">
            {formatCompactNumber(entry.value)}
          </span>
        </div>
      ))}
    </div>
  )
}

/** Tooltip for funnel chart */
function FunnelTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">{label}</p>
      <p className="text-sm text-zinc-500">
        <span className="font-semibold text-zinc-900 dark:text-zinc-50">
          {formatCompactNumber(payload[0].value)}
        </span>{" "}
        users
      </p>
    </div>
  )
}

/**
 * Weekly active users chart with previous period comparison.
 */
function WeeklyActiveUsersChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Active Users</CardTitle>
        <CardDescription>Current vs previous period</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-zinc-200 dark:stroke-zinc-800" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} className="text-zinc-400" axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} className="text-zinc-400" axisLine={false} tickLine={false} tickFormatter={(v: number) => formatCompactNumber(v)} />
              <Tooltip content={<WeeklyTooltip />} cursor={false} />
              <Bar dataKey="previousValue" name="Previous" fill="#a1a1aa" radius={[4, 4, 0, 0]} barSize={28} />
              <Bar dataKey="value" name="Current" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Conversion funnel visualization showing user drop-off at each stage.
 */
function ConversionFunnel() {
  /** Calculate conversion rates between stages */
  const getConversionRate = (index: number) => {
    if (index === 0) return 100
    return Math.round((funnelData[index].value / funnelData[0].value) * 100)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversion Funnel</CardTitle>
        <CardDescription>User journey from visitor to retained customer</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Funnel bars */}
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={funnelData}
              layout="vertical"
              margin={{ top: 0, right: 60, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} className="stroke-zinc-200 dark:stroke-zinc-800" />
              <XAxis type="number" tick={{ fontSize: 12 }} className="text-zinc-400" axisLine={false} tickLine={false} tickFormatter={(v: number) => formatCompactNumber(v)} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} className="text-zinc-400" axisLine={false} tickLine={false} width={80} />
              <Tooltip content={<FunnelTooltip />} cursor={false} />
              <Bar dataKey="value" name="Users" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion rate labels */}
        <div className="mt-4 grid grid-cols-5 gap-2 text-center text-xs text-zinc-500">
          {funnelData.map((_, i) => (
            <div key={i}>
              <span className="font-medium text-zinc-700 dark:text-zinc-300">
                {getConversionRate(i)}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

/**
 * Full analytics page with all charts and metrics.
 *
 * @example
 * <AnalyticsCharts />
 */
export function AnalyticsCharts() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <WeeklyActiveUsersChart />
      <ConversionFunnel />
    </div>
  )
}
