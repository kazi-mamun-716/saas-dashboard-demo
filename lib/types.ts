// ============================================================
// Shared Types for the SaaS Dashboard
// ============================================================

/** Stat card data shown on the overview dashboard */
export interface StatCardData {
  title: string
  value: string
  change: number // percentage change (positive = up, negative = down)
  changeLabel: string // e.g., "vs last month"
  icon: string // lucide icon name
  trend: "up" | "down"
}

/** Single data point in a time-series chart */
export interface ChartDataPoint {
  name: string // label (e.g., "Jan", "Mon")
  value: number
  previousValue?: number // for comparison charts
}

/** Revenue data broken down by source */
export interface RevenueData {
  month: string
  subscriptions: number
  oneTime: number
  ads: number
}

/** Customer record */
export interface Customer {
  id: string
  name: string
  email: string
  avatar: string // initials or emoji fallback
  plan: "Free" | "Pro" | "Enterprise"
  status: "Active" | "Inactive" | "Past Due"
  joinedDate: Date
  revenue: number
}

/** Subscription plan details */
export interface SubscriptionPlan {
  name: string
  price: number
  users: number
  revenue: number
  color: string // hex color for charts
}

/** Activity feed entry */
export interface Activity {
  id: string
  user: string
  action: string
  target: string
  timestamp: Date
  type: "payment" | "user" | "subscription" | "system"
}

/** Analytics metric */
export interface AnalyticsMetric {
  label: string
  value: string
  change: number
  data: ChartDataPoint[]
}

/** Sidebar navigation link */
export interface NavLink {
  label: string
  href: string
  icon: string // lucide icon name
  badge?: number // optional notification count
}
