// ============================================================
// useMounted — Client-side Mount Detection Hook
// ============================================================
// Prevents hydration mismatches by only rendering content
// after the component has mounted on the client.
// ============================================================

"use client"

import { useEffect, useState } from "react"

/**
 * Returns `true` once the component has mounted on the client.
 * Use to wrap client-only content to avoid hydration mismatches.
 *
 * @example
 * const mounted = useMounted()
 * if (!mounted) return <Skeleton />
 * return <ClientOnlyComponent />
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted
}
