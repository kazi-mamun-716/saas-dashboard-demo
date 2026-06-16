// ============================================================
// Mock Data Generators for the SaaS Dashboard
// ============================================================
// All data is randomly generated in a deterministic way for demo purposes.
// Replace these functions with real API calls in production.
// ============================================================

import type {
  StatCardData,
  ChartDataPoint,
  RevenueData,
  Customer,
  SubscriptionPlan,
  Activity,
} from "./types"

/** Generate stat cards for the overview dashboard */
export function getStatCards(): StatCardData[] {
  return [
    {
      title: "Monthly Recurring Revenue",
      value: "$128,430",
      change: 12.5,
      changeLabel: "vs last month",
      icon: "DollarSign",
      trend: "up",
    },
    {
      title: "Active Users",
      value: "24,563",
      change: 8.2,
      changeLabel: "vs last month",
      icon: "Users",
      trend: "up",
    },
    {
      title: "Churn Rate",
      value: "2.4%",
      change: -0.8,
      changeLabel: "vs last month",
      icon: "TrendingDown",
      trend: "down",
    },
    {
      title: "Avg. Revenue Per User",
      value: "$42.80",
      change: 3.1,
      changeLabel: "vs last month",
      icon: "Wallet",
      trend: "up",
    },
  ]
}

/** Generate monthly revenue chart data (last 12 months) */
export function getRevenueData(): RevenueData[] {
  return [
    { month: "Jan", subscriptions: 45000, oneTime: 12000, ads: 8000 },
    { month: "Feb", subscriptions: 48000, oneTime: 14000, ads: 7500 },
    { month: "Mar", subscriptions: 52000, oneTime: 11000, ads: 9000 },
    { month: "Apr", subscriptions: 58000, oneTime: 15000, ads: 8500 },
    { month: "May", subscriptions: 62000, oneTime: 13000, ads: 9500 },
    { month: "Jun", subscriptions: 65000, oneTime: 16000, ads: 10000 },
    { month: "Jul", subscriptions: 70000, oneTime: 14000, ads: 11000 },
    { month: "Aug", subscriptions: 75000, oneTime: 18000, ads: 10500 },
    { month: "Sep", subscriptions: 82000, oneTime: 17000, ads: 11500 },
    { month: "Oct", subscriptions: 88000, oneTime: 19000, ads: 12000 },
    { month: "Nov", subscriptions: 95000, oneTime: 21000, ads: 13000 },
    { month: "Dec", subscriptions: 102000, oneTime: 25000, ads: 14000 },
  ]
}

/** Generate weekly active users data (last 4 weeks) */
export function getWeeklyActiveUsers(): ChartDataPoint[] {
  return [
    { name: "Week 1", value: 18500, previousValue: 16200 },
    { name: "Week 2", value: 20100, previousValue: 17800 },
    { name: "Week 3", value: 22300, previousValue: 19500 },
    { name: "Week 4", value: 24563, previousValue: 21000 },
  ]
}

/** Generate conversion funnel data */
export function getFunnelData(): ChartDataPoint[] {
  return [
    { name: "Visitors", value: 84500 },
    { name: "Sign Ups", value: 12500 },
    { name: "Activated", value: 8900 },
    { name: "Paid", value: 4200 },
    { name: "Retained", value: 3800 },
  ]
}

/** Generate customer list */
export function getCustomers(): Customer[] {
  return [
    { id: "1", name: "Alice Johnson", email: "alice@example.com", avatar: "AJ", plan: "Enterprise", status: "Active", joinedDate: new Date("2023-06-15"), revenue: 12800 },
    { id: "2", name: "Bob Smith", email: "bob@example.com", avatar: "BS", plan: "Pro", status: "Active", joinedDate: new Date("2023-08-22"), revenue: 4800 },
    { id: "3", name: "Carol White", email: "carol@example.com", avatar: "CW", plan: "Free", status: "Active", joinedDate: new Date("2024-01-10"), revenue: 0 },
    { id: "4", name: "David Brown", email: "david@example.com", avatar: "DB", plan: "Pro", status: "Inactive", joinedDate: new Date("2023-03-05"), revenue: 2400 },
    { id: "5", name: "Eva Martinez", email: "eva@example.com", avatar: "EM", plan: "Enterprise", status: "Active", joinedDate: new Date("2022-11-30"), revenue: 25600 },
    { id: "6", name: "Frank Lee", email: "frank@example.com", avatar: "FL", plan: "Pro", status: "Past Due", joinedDate: new Date("2024-02-14"), revenue: 1200 },
    { id: "7", name: "Grace Kim", email: "grace@example.com", avatar: "GK", plan: "Free", status: "Active", joinedDate: new Date("2024-04-01"), revenue: 0 },
    { id: "8", name: "Henry Davis", email: "henry@example.com", avatar: "HD", plan: "Enterprise", status: "Active", joinedDate: new Date("2023-01-20"), revenue: 19200 },
    { id: "9", name: "Iris Chen", email: "iris@example.com", avatar: "IC", plan: "Pro", status: "Active", joinedDate: new Date("2023-09-12"), revenue: 3600 },
    { id: "10", name: "Jack Wilson", email: "jack@example.com", avatar: "JW", plan: "Free", status: "Inactive", joinedDate: new Date("2024-03-25"), revenue: 0 },
    { id: "11", name: "Karen Taylor", email: "karen@example.com", avatar: "KT", plan: "Pro", status: "Active", joinedDate: new Date("2023-07-08"), revenue: 6000 },
    { id: "12", name: "Leo Anderson", email: "leo@example.com", avatar: "LA", plan: "Enterprise", status: "Active", joinedDate: new Date("2022-09-15"), revenue: 32000 },
  ]
}

/** Generate subscription plan breakdown */
export function getSubscriptionPlans(): SubscriptionPlan[] {
  return [
    { name: "Free", price: 0, users: 12500, revenue: 0, color: "#94a3b8" },
    { name: "Pro", price: 29, users: 8200, revenue: 237800, color: "#6366f1" },
    { name: "Enterprise", price: 99, users: 3863, revenue: 382437, color: "#8b5cf6" },
  ]
}

/** Generate recent activity feed */
export function getRecentActivity(): Activity[] {
  const now = new Date()
  return [
    { id: "a1", user: "Alice Johnson", action: "upgraded to", target: "Enterprise Plan", timestamp: new Date(now.getTime() - 1000 * 60 * 15), type: "subscription" },
    { id: "a2", user: "Bob Smith", action: "paid invoice", target: "$480.00", timestamp: new Date(now.getTime() - 1000 * 60 * 45), type: "payment" },
    { id: "a3", user: "Carol White", action: "signed up for", target: "Free Plan", timestamp: new Date(now.getTime() - 1000 * 60 * 120), type: "user" },
    { id: "a4", user: "System", action: "deployed update", target: "v2.4.1", timestamp: new Date(now.getTime() - 1000 * 60 * 180), type: "system" },
    { id: "a5", user: "David Brown", action: "reactivated", target: "Pro Plan", timestamp: new Date(now.getTime() - 1000 * 60 * 300), type: "subscription" },
    { id: "a6", user: "Eva Martinez", action: "added team member", target: "Engineering Team", timestamp: new Date(now.getTime() - 1000 * 60 * 480), type: "user" },
    { id: "a7", user: "Frank Lee", action: "payment failed", target: "$29.00", timestamp: new Date(now.getTime() - 1000 * 60 * 600), type: "payment" },
    { id: "a8", user: "Grace Kim", action: "completed onboarding", target: "Getting Started Guide", timestamp: new Date(now.getTime() - 1000 * 60 * 900), type: "system" },
  ]
}
