// ============================================================
// CustomerTable — Searchable Customer Data Table
// ============================================================
// Features:
// - Real-time search/filter by name or email
// - Plan and status badges with color coding
// - Formatted revenue and dates
// - Responsive horizontal scroll on mobile
// - Hover row highlighting
// ============================================================

"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge, type BadgeVariant } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { getCustomers } from "@/lib/data"
import { formatCurrency, formatDate } from "@/lib/utils"
import { Search } from "lucide-react"

const customers = getCustomers()

/** Map plan names to badge variant colors */
const planBadge: Record<string, BadgeVariant> = {
  Free: "default",
  Pro: "info",
  Enterprise: "purple",
}

/** Map status to badge variant colors */
const statusBadge: Record<string, BadgeVariant> = {
  Active: "success",
  Inactive: "warning",
  "Past Due": "danger",
}

/**
 * Customer table with search functionality.
 * Filters customers by name or email in real-time as you type.
 *
 * @example
 * <CustomerTable />
 */
export function CustomerTable() {
  const [search, setSearch] = useState("")

  // Filter customers by name or email (case-insensitive)
  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle>Customers</CardTitle>
          {/* Search input */}
          <div className="relative max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={cn(
                "h-10 w-full rounded-lg border border-zinc-300 bg-transparent pl-10 pr-4 text-sm",
                "placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                "dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400"
              )}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* Table container — scrollable on mobile */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800">
                <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
                  Customer
                </th>
                <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
                  Plan
                </th>
                <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
                  Status
                </th>
                <th className="px-6 py-3 text-left font-medium text-zinc-500 dark:text-zinc-400">
                  Joined
                </th>
                <th className="px-6 py-3 text-right font-medium text-zinc-500 dark:text-zinc-400">
                  Revenue
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b border-zinc-100 transition-colors hover:bg-zinc-50 dark:border-zinc-800/50 dark:hover:bg-zinc-800/30"
                >
                  {/* Customer name + email + avatar */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar size="sm">
                        <AvatarFallback initials={customer.avatar} />
                      </Avatar>
                      <div>
                        <p className="font-medium text-zinc-900 dark:text-zinc-100">
                          {customer.name}
                        </p>
                        <p className="text-xs text-zinc-400">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  {/* Plan badge */}
                  <td className="px-6 py-4">
                    <Badge variant={planBadge[customer.plan]}>
                      {customer.plan}
                    </Badge>
                  </td>
                  {/* Status badge */}
                  <td className="px-6 py-4">
                    <Badge variant={statusBadge[customer.status]}>
                      {customer.status}
                    </Badge>
                  </td>
                  {/* Join date */}
                  <td className="px-6 py-4 text-zinc-500">
                    {formatDate(customer.joinedDate)}
                  </td>
                  {/* Revenue (right-aligned) */}
                  <td className="px-6 py-4 text-right font-medium text-zinc-900 dark:text-zinc-100">
                    {customer.revenue > 0
                      ? formatCurrency(customer.revenue)
                      : "—"}
                  </td>
                </tr>
              ))}
              {/* Empty state */}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-sm text-zinc-400"
                  >
                    No customers found matching "{search}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
