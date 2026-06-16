// ============================================================
// Hero — Landing Page Hero Section
// ============================================================
// A simple, elegant landing page that introduces the SaaS
// dashboard. Shows different CTAs based on auth state.
// ============================================================

import Link from "next/link"
import { ArrowRight, FileText } from "lucide-react"

/**
 * Landing page hero with call-to-action buttons.
 * Signed-in users go to dashboard; others go to sign-up.
 */
export function Hero() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-50 via-white to-indigo-50 px-4 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/30">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-indigo-100/50 blur-3xl dark:bg-indigo-900/20" />
        <div className="absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-purple-100/50 blur-3xl dark:bg-purple-900/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300">
          Built with Next.js 16 + React 19 + Clerk Auth
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl lg:text-7xl">
          Modern SaaS
          <br />
          <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
            Analytics Dashboard
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-500 dark:text-zinc-400">
          A fully-responsive, dark-mode-ready dashboard with real-time metrics,
          beautiful charts, customer management, subscription analytics, and
          secure authentication.
        </p>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/sign-up"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-700 hover:shadow-indigo-500/35 active:scale-[0.98]"
          >
            Get Started Free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-12 items-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:bg-zinc-50 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            View Dashboard
          </Link>
          <Link
            href="/sign-in"
            className="inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
          >
            Sign In
          </Link>
        </div>

        {/* Secondary link to docs */}
        <div className="mt-6">
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
          >
            <FileText className="h-4 w-4" />
            Read the documentation
          </Link>
        </div>

        {/* Feature preview badges */}
        <div className="mt-16 flex flex-wrap justify-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
          {[
            "Revenue Charts",
            "Customer Table",
            "Dark Mode",
            "Responsive",
            "Animations",
            "Auth",
          ].map((feature) => (
            <span
              key={feature}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1.5 text-xs dark:border-zinc-800"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              {feature}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 text-center text-xs text-zinc-400">
        Open source sample dashboard. Use, modify, and share freely.
      </div>
    </div>
  )
}
