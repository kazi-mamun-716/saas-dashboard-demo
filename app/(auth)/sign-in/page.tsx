// ============================================================
// Sign-In Page — Clerk Authentication
// ============================================================
// Uses Clerk's prebuilt SignIn component with custom styling.
// Supports email/password, Google OAuth, and more.
// ============================================================

import { SignIn } from "@clerk/nextjs"

export default function SignInPage() {
  return (
    <div className="w-full max-w-md">
      <SignIn
        path="/sign-in"
        routing="path"
        signUpUrl="/sign-up"
        // Force redirect to dashboard after sign-in
        forceRedirectUrl="/"
      />
    </div>
  )
}
