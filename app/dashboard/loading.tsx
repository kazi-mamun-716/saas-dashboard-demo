// ============================================================
// Dashboard Loading State
// ============================================================
// Shows skeleton placeholders while dashboard content loads.
// Uses Next.js built-in loading.tsx convention with Suspense.
// ============================================================

import { DashboardSkeleton } from "@/components/shared/loading-skeleton"

export default function DashboardLoading() {
  return <DashboardSkeleton />
}
