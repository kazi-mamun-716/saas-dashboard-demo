// ============================================================
// Billing — Subscription & Invoice Management
// ============================================================
// Features:
// - Current plan display with features
// - Plan upgrade/downgrade options (mock)
// - Recent invoices table with status
// - Payment method display
// - All data is mock — replace with Stripe API in production
// ============================================================

"use client"

import { useState, useCallback } from "react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { formatCurrency, formatDate } from "@/lib/utils"
import {
  CreditCard,
  Check,
  Download,
  CircleCheck,
  AlertCircle,
  Clock,
  Loader2,
} from "lucide-react"

// ============ Mock Data ============

type PlanTier = "Free" | "Pro" | "Enterprise"
type InvoiceStatus = "paid" | "pending" | "failed"

interface Invoice {
  id: string
  date: Date
  amount: number
  status: InvoiceStatus
  description: string
}

const currentPlan: PlanTier = "Pro"

const plans: Array<{
  tier: PlanTier
  price: number
  popular: boolean
  features: string[]
}> = [
  {
    tier: "Free",
    price: 0,
    popular: false,
    features: [
      "Up to 3 team members",
      "Basic analytics",
      "7-day data retention",
      "Email support",
    ],
  },
  {
    tier: "Pro",
    price: 29,
    popular: true,
    features: [
      "Up to 20 team members",
      "Advanced analytics",
      "90-day data retention",
      "Priority email support",
      "API access",
    ],
  },
  {
    tier: "Enterprise",
    price: 99,
    popular: false,
    features: [
      "Unlimited team members",
      "Custom analytics",
      "Unlimited data retention",
      "Dedicated support",
      "API access + webhooks",
      "SSO & SAML",
      "Custom integrations",
    ],
  },
]

const invoices: Invoice[] = [
  { id: "INV-2024-012", date: new Date("2024-12-01"), amount: 2900, status: "paid", description: "Pro Plan — Monthly" },
  { id: "INV-2024-011", date: new Date("2024-11-01"), amount: 2900, status: "paid", description: "Pro Plan — Monthly" },
  { id: "INV-2024-010", date: new Date("2024-10-01"), amount: 2900, status: "paid", description: "Pro Plan — Monthly" },
  { id: "INV-2024-009", date: new Date("2024-09-01"), amount: 2900, status: "paid", description: "Pro Plan — Monthly" },
  { id: "INV-2024-008", date: new Date("2024-08-01"), amount: 2900, status: "pending", description: "Pro Plan — Monthly" },
  { id: "INV-2024-007", date: new Date("2024-07-01"), amount: 2900, status: "failed", description: "Pro Plan — Monthly" },
]

const statusIcon: Record<InvoiceStatus, typeof CircleCheck> = {
  paid: CircleCheck,
  pending: Clock,
  failed: AlertCircle,
}

const statusColor: Record<InvoiceStatus, string> = {
  paid: "text-emerald-600 dark:text-emerald-400",
  pending: "text-amber-600 dark:text-amber-400",
  failed: "text-red-600 dark:text-red-400",
}

const statusBadge: Record<InvoiceStatus, "success" | "warning" | "danger"> = {
  paid: "success",
  pending: "warning",
  failed: "danger",
}

export function Billing() {
  const [selectedPlan, setSelectedPlan] = useState<PlanTier>(currentPlan)
  const [loading, setLoading] = useState(false)

  /** Trigger a notification + email when plan changes */
  const notifyPlanChange = useCallback(async (tier: PlanTier) => {
    try {
      await fetch("/api/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "plan_change",
          title: "Plan Updated",
          message: `Your subscription has been changed to ${tier}.`,
          newPlan: tier,
          email: "admin@saasdashboard.demo",
        }),
      })
    } catch {
      // Notifications are best-effort
    }
  }, [])

  /** Handle plan change with notification */
  async function handleChangePlan(tier: PlanTier) {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSelectedPlan(tier)
    setLoading(false)
    // Fire notification asynchronously
    notifyPlanChange(tier)
  }

  const isCurrentPlan = (tier: PlanTier) => tier === selectedPlan

  return (
    <div className="space-y-8">
      {/* ===== Current Subscription ===== */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-zinc-500" />
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>
                You are currently on the{" "}
                <strong className="text-zinc-900 dark:text-zinc-100">
                  {selectedPlan}
                </strong>{" "}
                plan
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg bg-indigo-50 p-4 dark:bg-indigo-950/30">
            <div>
              <p className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                {selectedPlan === "Free"
                  ? "$0/mo"
                  : `$${
                      plans.find((p) => p.tier === selectedPlan)?.price
                    }/mo`}
              </p>
              <p className="text-sm text-zinc-500">
                {selectedPlan === "Free"
                  ? "Basic features for getting started"
                  : selectedPlan === "Pro"
                  ? "Everything you need for a growing business"
                  : "Advanced features for large organizations"}
              </p>
            </div>
            <Badge variant="info" className="text-sm">
              {selectedPlan} Plan
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* ===== Plan Comparison ===== */}
      <Card>
        <CardHeader>
          <CardTitle>Available Plans</CardTitle>
          <CardDescription>
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.tier}
                className={cn(
                  "relative flex flex-col rounded-xl border p-5 transition-all",
                  isCurrentPlan(plan.tier)
                    ? "border-indigo-300 bg-indigo-50/50 shadow-sm dark:border-indigo-700 dark:bg-indigo-950/20"
                    : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-600"
                )}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-medium text-white">
                    Most Popular
                  </span>
                )}

                {/* Plan header */}
                <div className="mb-4 text-center">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                    {plan.tier}
                  </h3>
                  <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                    ${plan.price}
                    <span className="text-sm font-normal text-zinc-400">
                      /mo
                    </span>
                  </p>
                </div>

                {/* Features */}
                <ul className="mb-6 flex-1 space-y-2.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Action button */}
                <Button
                  variant={isCurrentPlan(plan.tier) ? "secondary" : "primary"}
                  onClick={() => handleChangePlan(plan.tier)}
                  isLoading={loading}
                  disabled={isCurrentPlan(plan.tier)}
                  className="w-full"
                >
                  {isCurrentPlan(plan.tier) ? "Current Plan" : `Switch to ${plan.tier}`}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ===== Payment Method ===== */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>
            Your card on file for billing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
            <div className="flex h-10 w-14 items-center justify-center rounded-lg bg-zinc-100 text-sm font-bold text-zinc-500 dark:bg-zinc-800">
              VISA
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                Visa ending in 4242
              </p>
              <p className="text-xs text-zinc-400">
                Expires 12/2027
              </p>
            </div>
            <Button variant="outline" size="sm">
              Update
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* ===== Invoices ===== */}
      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
          <CardDescription>
            View and download your past invoices
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  <th className="px-6 py-3 text-left font-medium text-zinc-500">
                    Invoice
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-zinc-500">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right font-medium text-zinc-500">
                    Invoice
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => {
                  const StatusIcon = statusIcon[inv.status]
                  return (
                    <tr
                      key={inv.id}
                      className="border-b border-zinc-100 transition-colors hover:bg-zinc-50 dark:border-zinc-800/50 dark:hover:bg-zinc-800/30"
                    >
                      <td className="px-6 py-3.5 font-medium text-zinc-900 dark:text-zinc-100">
                        {inv.id}
                      </td>
                      <td className="px-6 py-3.5 text-zinc-500">
                        {formatDate(inv.date)}
                      </td>
                      <td className="px-6 py-3.5 text-zinc-600 dark:text-zinc-400">
                        {inv.description}
                      </td>
                      <td className="px-6 py-3.5 font-medium text-zinc-900 dark:text-zinc-100">
                        {formatCurrency(inv.amount)}
                      </td>
                      <td className="px-6 py-3.5">
                        <Badge variant={statusBadge[inv.status]}>
                          <StatusIcon
                            className={cn("mr-1 h-3 w-3", statusColor[inv.status])}
                          />
                          {inv.status.charAt(0).toUpperCase() +
                            inv.status.slice(1)}
                        </Badge>
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
