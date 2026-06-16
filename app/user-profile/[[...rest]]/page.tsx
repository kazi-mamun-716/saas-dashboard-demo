// ============================================================
// User Profile Page — Clerk Account Management
// ============================================================
// Allows users to manage their account settings:
// - Update name, email, password
// - Connected accounts (Google OAuth, etc.)
// - Security settings
// ============================================================

import { UserProfile } from "@clerk/nextjs"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function UserProfilePage() {
  return (
    <div className="min-h-screen bg-zinc-50 py-12 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl px-4">
        {/* Back link */}
        <Link
          href="/settings"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Settings
        </Link>

        {/* Clerk UserProfile */}
        <UserProfile
          routing="path"
          path="/user-profile"
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "shadow-lg border border-zinc-200 dark:border-zinc-800 rounded-xl",
              navbar: "hidden",
              pageScrollBox: "p-6",
            },
          }}
        />
      </div>
    </div>
  )
}
