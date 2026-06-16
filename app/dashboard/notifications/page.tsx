// ============================================================
// Notifications Page — In-App Notification Center
// ============================================================
// Displays real-time notifications for invoice events,
// team member activity, and plan changes.
// ============================================================

import type { Metadata } from "next"
import { NotificationCenter } from "@/components/dashboard/notification-center"

export const metadata: Metadata = {
  title: "Notifications — SaaS Dashboard",
  description: "View and manage your notifications.",
}

export default function NotificationsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Notifications
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Stay updated on invoices, team activity, and account changes.
        </p>
      </div>

      <NotificationCenter />
    </div>
  )
}
