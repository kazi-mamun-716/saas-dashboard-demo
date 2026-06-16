// ============================================================
// Sign-Up Page — Clerk Registration
// ============================================================
// Uses Clerk's prebuilt SignUp component with custom styling.
// Users can register with email/password or Google OAuth.
// ============================================================

import { SignUp } from "@clerk/nextjs"

export default function SignUpPage() {
  return (
    <div className="w-full max-w-md">
      <SignUp
        path="/sign-up"
        routing="path"
        signInUrl="/sign-in"
        // Force redirect to dashboard after sign-up
        forceRedirectUrl="/"
      />
    </div>
  )
}
