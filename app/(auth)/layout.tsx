// ============================================================
// Auth Layout — Centered Auth Page Shell
// ============================================================
// Provides a centered layout for sign-in and sign-up pages
// with the SaaS branding/logo at the top.
// ============================================================

import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-indigo-50 px-4 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/20">
      {/* Logo / Branding */}
      <Link href="/" className="mb-8 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-lg font-bold text-white shadow-md">
          S
        </div>
        <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          SaaS<span className="text-indigo-500">Dash</span>
        </span>
      </Link>

      {/* Auth card (Clerk components render here) */}
      {children}

      {/* Footer link */}
      <p className="mt-8 text-sm text-zinc-400">
        <Link href="/" className="hover:text-zinc-600 dark:hover:text-zinc-300">
          ← Back to home
        </Link>
      </p>
    </div>
  )
}
