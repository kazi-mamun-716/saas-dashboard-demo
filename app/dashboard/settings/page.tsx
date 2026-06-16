// ============================================================
// Settings Page — Profile & Preferences
// ============================================================
// Contains the settings form for updating profile info,
// notification preferences, and appearance.
// ============================================================

import type { Metadata } from "next"
import { SettingsForm } from "@/components/dashboard/settings-form"

export const metadata: Metadata = {
  title: "Settings — SaaS Dashboard",
  description: "Manage your profile, notifications, and preferences.",
}

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Settings
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Manage your account settings and preferences.
        </p>
      </div>

      {/* Settings form */}
      <SettingsForm />
    </div>
  )
}
