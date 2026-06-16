// ============================================================
// Billing Page — Subscription & Invoices
// ============================================================
// Displays current plan, plan comparison, payment method,
// and billing history with invoices.
// All data is mock for demo purposes.
// ============================================================

import type { Metadata } from "next"
import { Billing } from "@/components/dashboard/billing"

export const metadata: Metadata = {
  title: "Billing — SaaS Dashboard",
  description: "Manage your subscription, invoices, and payment methods.",
}

export default function BillingPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Billing
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Manage your subscription, view invoices, and update payment methods.
        </p>
      </div>

      <Billing />
    </div>
  )
}
