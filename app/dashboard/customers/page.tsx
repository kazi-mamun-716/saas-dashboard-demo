// ============================================================
// Customers Page — Customer Management
// ============================================================
// Displays the searchable customer data table with
// plan, status, and revenue information.
// ============================================================

import type { Metadata } from "next"
import { CustomerTable } from "@/components/dashboard/customer-table"

export const metadata: Metadata = {
  title: "Customers — SaaS Dashboard",
  description: "Manage and view all customers.",
}

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Customers
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          View and manage your customer base.
        </p>
      </div>

      {/* Customer data table */}
      <CustomerTable />
    </div>
  )
}
