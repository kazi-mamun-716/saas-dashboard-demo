// ============================================================
// Team Page — Organization & Team Management
// ============================================================
// Uses Clerk's Organization API to manage teams:
// - Switch or create organizations
// - View team members
// - Invite new members via email
//
// NOTE: Enable Organizations in your Clerk Dashboard:
// https://dashboard.clerk.com → Organizations → Enable
// ============================================================

import type { Metadata } from "next"
import { TeamManagement } from "@/components/dashboard/team-management"

export const metadata: Metadata = {
  title: "Team — SaaS Dashboard",
  description:
    "Manage your organization, team members, and invitations.",
}

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Team
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Manage your organization and invite team members.
        </p>
      </div>

      {/* Team management component */}
      <TeamManagement />
    </div>
  )
}
