// ============================================================
// Clerk Middleware — Route Protection
// ============================================================
// Protects dashboard routes while keeping public pages accessible.
// Uses Clerk's built-in authMiddleware for session management.
//
// Public routes: /, /docs, /sign-in, /sign-up, /api/*
// Protected routes: everything under (dashboard) group
// ============================================================

import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"

// Define which routes are public (no auth required)
const isPublicRoute = createRouteMatcher([
  "/",
  "/docs(.*)",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/public(.*)",
])

export default clerkMiddleware(async (auth, req) => {
  // Protect all non-public routes
  if (!isPublicRoute(req)) {
    await auth.protect()
  }
})

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
