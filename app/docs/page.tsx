// ============================================================
// Docs Page — SaaS Dashboard Documentation & Integration Guide
// ============================================================
// Provides:
// - Overview of the dashboard features
// - Step-by-step integration guide for adding to any project
// - Component usage examples
// - Customization tips
// ============================================================

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft, ExternalLink } from "lucide-react"

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        {/* Hero section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            SaaS Dashboard <span className="text-indigo-500">Docs</span>
          </h1>
          <p className="mt-3 text-lg text-zinc-500 dark:text-zinc-400">
            A modern, animated, fully-responsive SaaS analytics dashboard built
            with Next.js 16, React 19, and Tailwind CSS v4.
          </p>
        </div>

        {/* ======= FEATURES ======= */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            ✨ Features
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Revenue Overview", desc: "Stacked area chart with 12-month revenue breakdown by source (subscriptions, one-time, ads)." },
              { title: "Stat Cards", desc: "4 key metrics (MRR, Active Users, Churn Rate, ARPU) with trend indicators and hover effects." },
              { title: "Analytics Page", desc: "Weekly active users comparison chart and conversion funnel visualization." },
              { title: "Customer Table", desc: "Searchable customer data table with plan/status badges and formatted revenue." },
              { title: "Subscription Plans", desc: "Plan breakdown bar chart with revenue per tier (Free, Pro, Enterprise)." },
              { title: "Dark/Light Mode", desc: "Persistent theme toggle with smooth transitions and OS preference detection." },
              { title: "Responsive Design", desc: "Mobile navigation drawer, responsive grids, and touch-friendly interactions." },
              { title: "Animations", desc: "Smooth hover transitions, loading skeletons, and micro-interactions throughout." },
              { title: "Authentication", desc: "Secure sign-in/sign-up with Clerk. Supports email/password, Google OAuth, and session management out of the box." },
            ].map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* ======= TECH STACK ======= */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            🛠 Tech Stack
          </h2>
          <Card>
            <CardContent className="p-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800">
                    <th className="py-2 pr-4 text-left font-medium text-zinc-500">Technology</th>
                    <th className="py-2 text-left font-medium text-zinc-500">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Next.js 16", "React framework with App Router & Server Components"],
                    ["React 19", "UI library with Server Components"],
                    ["Tailwind CSS v4", "Utility-first CSS framework"],
                    ["TypeScript", "Type safety & developer experience"],
                    ["Recharts", "Composable charting library"],
                    ["Lucide React", "Clean, consistent icon library"],
                    ["Framer Motion", "Animation library (ready for enhancements)"],
                    ["Clerk", "Authentication (sign-in, sign-up, session management, Google OAuth)"],
                    ["date-fns", "Date formatting utilities"],
                    ["shadcn/ui", "Design system primitives (adapted)"],
                  ].map(([tech, purpose]) => (
                    <tr key={tech as string} className="border-b border-zinc-100 last:border-0 dark:border-zinc-800/50">
                      <td className="py-3 pr-4 font-medium text-zinc-900 dark:text-zinc-100">{tech}</td>
                      <td className="py-3 text-zinc-500">{purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </section>

        {/* ======= INTEGRATION GUIDE ======= */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            🔌 Integration Guide
          </h2>
          <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
            Add this dashboard to any existing Next.js project in 5 simple steps.
          </p>

          <div className="space-y-6">
            {/* Step 1 */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400">
                    1
                  </span>
                  <CardTitle className="text-base">Install Dependencies</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-zinc-500">Run this command in your project root:</p>
                <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
                  <code>{`npm install recharts lucide-react framer-motion date-fns class-variance-authority clsx tailwind-merge @radix-ui/react-slot tailwindcss-animate`}</code>
                </pre>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400">
                    2
                  </span>
                  <CardTitle className="text-base">Copy the Files</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-zinc-500">
                  Copy these folders into your project:
                </p>
                <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
                  <code>{`components/     # UI + Dashboard + Shared components
lib/            # Types, utilities, mock data
hooks/          # Custom React hooks
app/dashboard/            # Dashboard pages (protected)`}</code>
                </pre>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400">
                    3
                  </span>
                  <CardTitle className="text-base">Configure Tailwind CSS</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-zinc-500">
                  Ensure your <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">app/globals.css</code> has these Tailwind directives:
                </p>
                <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
                  <code>{`@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

:root { --background: #ffffff; --foreground: #171717; }
.dark { --background: #0a0a0a; --foreground: #ededed; }

body {
  background: var(--background);
  color: var(--foreground);
  font-synthesis: none;
}`}</code>
                </pre>
              </CardContent>
            </Card>

            {/* Step 4 */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400">
                    4
                  </span>
                  <CardTitle className="text-base">Replace Mock Data</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-zinc-500">
                  Edit <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">lib/data.ts</code> to replace mock data generators with your real API calls:
                </p>
                <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
                  <code>{`// Example: Replace mock data with your API
export async function getStatCards(): Promise<StatCardData[]> {
  const res = await fetch("/api/dashboard/stats")
  return res.json()
}`}</code>
                </pre>
              </CardContent>
            </Card>
          </div>
        </section>

            {/* Step 5 */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-400">
                    5
                  </span>
                  <CardTitle className="text-base">Add Authentication (Optional)</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-zinc-500">
                  The dashboard uses <strong>Clerk</strong> for authentication. To enable it:
                </p>
                <ol className="list-inside list-decimal space-y-2 text-sm text-zinc-500">
                  <li>Sign up at <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">clerk.com</code> and create an application</li>
                  <li>Copy your <strong>Publishable Key</strong> and <strong>Secret Key</strong></li>
                  <li>Create a <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">.env.local</code> file with both keys</li>
                </ol>
                <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-100">
                  <code>{`# .env.local
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_your_key
CLERK_SECRET_KEY=sk_your_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard`}</code>
                </pre>
                <p className="text-sm text-zinc-500">
                  Alternatively, remove the <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">middleware.ts</code>, ClerkProvider from <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">layout.tsx</code>, and Clerk imports from components to use the dashboard without auth.
                </p>
              </CardContent>
            </Card>

        {/* ======= CUSTOMIZATION ======= */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            🎨 Customization Tips
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Colors</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Edit the <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">indigo-*</code> utility classes throughout the components to match your brand colors. The primary accent is <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">indigo</code>.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Charts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  All chart colors are defined inline in the component files. Search for hex codes like <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">#6366f1</code> to customize.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Pages</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Add new pages by creating files in <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">app/dashboard/</code>. Update the sidebar navigation links in <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">components/dashboard/sidebar.tsx</code>.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Auth Provider</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  The dashboard uses <strong>Clerk</strong> by default. To switch to another provider, update <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">middleware.ts</code> and <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">app/layout.tsx</code>. Sign-in/up pages are in <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">app/(auth)/</code>.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* ======= FILE STRUCTURE ======= */}
        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            📁 File Structure
          </h2>
          <Card>
            <CardContent className="p-6">
              <pre className="overflow-x-auto text-sm text-zinc-700 dark:text-zinc-300">
                <code>{`sass-dashboard/
├── app/
│   ├── (dashboard)/           # Dashboard route group
│   │   ├── layout.tsx         # Dashboard shell (sidebar + header)
│   │   ├── page.tsx           # Overview page
│   │   ├── loading.tsx        # Loading skeleton
│   │   ├── analytics/         # Analytics page
│   │   ├── customers/         # Customers page
│   │   ├── subscriptions/     # Subscriptions page
│   │   └── settings/          # Settings page
│   ├── docs/                  # Documentation page
│   ├── layout.tsx             # Root layout (fonts, metadata)
│   ├── page.tsx               # Landing page
│   └── globals.css            # Global styles & Tailwind
├── components/
│   ├── ui/                    # Primitive components
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── dashboard/             # Dashboard-specific widgets
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   ├── stat-card.tsx
│   │   ├── revenue-chart.tsx
│   │   ├── recent-activity.tsx
│   │   ├── customer-table.tsx
│   │   ├── subscription-overview.tsx
│   │   ├── analytics-charts.tsx
│   │   └── settings-form.tsx
│   ├── shared/                # Shared components
│   │   ├── theme-toggle.tsx
│   │   ├── mobile-nav.tsx
│   │   └── loading-skeleton.tsx
│   └── landing/               # Landing page components
├── lib/                       # Utilities & data
│   ├── types.ts
│   ├── utils.ts
│   └── data.ts
└── hooks/                     # Custom hooks`}</code>
              </pre>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <div className="border-t border-zinc-200 pt-8 text-center text-sm text-zinc-400 dark:border-zinc-800">
          <p>
            Built with Next.js 16, React 19 & Tailwind CSS v4.{" "}
            <a
              href="https://codebuff.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              Codebuff <ExternalLink className="h-3 w-3" />
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
