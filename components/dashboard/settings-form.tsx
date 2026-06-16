// ============================================================
// SettingsForm — Profile & Preferences Settings
// ============================================================
// Features:
// - Profile info pre-filled from Clerk (real user data)
// - Saves name changes via Clerk's user.update() API
// - Persists bio & notifications via Supabase database
// - Falls back to Clerk unsafeMetadata if Supabase is not set
// - Loading state while data loads
// ============================================================

"use client"

import { useState, useEffect } from "react"
import { useUser } from "@clerk/nextjs"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Save, Bell, User, Palette, Loader2 } from "lucide-react"

export function SettingsForm() {
  const { user, isLoaded } = useUser()

  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState("")
  const [loadingSettings, setLoadingSettings] = useState(true)
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    bio: "",
    emailNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
  })

  /** Load user data from Clerk + settings from Supabase */
  useEffect(() => {
    async function load() {
      if (!user) return

      setLoadingSettings(true)

      // Step 1: Load from Clerk (name, email)
      setForm((prev) => ({
        ...prev,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.primaryEmailAddress?.emailAddress || "",
      }))

      // Step 2: Load settings from Supabase API
      try {
        const res = await fetch(`/api/settings?userId=${user.id}`)
        if (res.ok) {
          const data = await res.json()
          setForm((prev) => ({
            ...prev,
            bio: data.bio || "",
            emailNotifications: data.emailNotifications ?? true,
            pushNotifications: data.pushNotifications ?? false,
            weeklyDigest: data.weeklyDigest ?? true,
          }))
        } else {
          // Fallback to Clerk unsafeMetadata
          const meta = user.unsafeMetadata as Record<string, unknown> | undefined
          setForm((prev) => ({
            ...prev,
            bio: (meta?.bio as string) || "",
            emailNotifications: (meta?.emailNotifications as boolean) ?? true,
            pushNotifications: (meta?.pushNotifications as boolean) ?? false,
            weeklyDigest: (meta?.weeklyDigest as boolean) ?? true,
          }))
        }
      } catch {
        // Fallback to Clerk unsafeMetadata on network error
        const meta = user.unsafeMetadata as Record<string, unknown> | undefined
        setForm((prev) => ({
          ...prev,
          bio: (meta?.bio as string) || "",
          emailNotifications: (meta?.emailNotifications as boolean) ?? true,
          pushNotifications: (meta?.pushNotifications as boolean) ?? false,
          weeklyDigest: (meta?.weeklyDigest as boolean) ?? true,
        }))
      } finally {
        setLoadingSettings(false)
      }
    }

    load()
  }, [user])

  /**
   * Save all settings — Clerk name + Supabase bio/preferences.
   * Falls back to Clerk unsafeMetadata if Supabase API fails.
   */
  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    setError("")

    try {
      // Step 1: Update name on Clerk profile
      await user?.update({
        firstName: form.firstName,
        lastName: form.lastName,
      })

      // Step 2: Save bio & preferences via API (→ Supabase)
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id,
          bio: form.bio,
          emailNotifications: form.emailNotifications,
          pushNotifications: form.pushNotifications,
          weeklyDigest: form.weeklyDigest,
        }),
      })

      if (!res.ok) {
        // Fallback: save to Clerk unsafeMetadata
        await user?.update({
          unsafeMetadata: {
            bio: form.bio,
            emailNotifications: form.emailNotifications,
            pushNotifications: form.pushNotifications,
            weeklyDigest: form.weeklyDigest,
          },
        })
      }

      setSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      setSaving(false)
      setError(
        err instanceof Error ? err.message : "Failed to save changes"
      )
    }
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-zinc-400" />
        <span className="ml-3 text-sm text-zinc-400">Loading profile...</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* ===== Profile Section ===== */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-zinc-500" />
            <CardTitle>Profile</CardTitle>
          </div>
          <CardDescription>
            Your name syncs to your Clerk account. Bio and preferences are
            saved to your database (Supabase) or fall back to Clerk metadata.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* First Name */}
          <div className="space-y-2">
            <label
              htmlFor="firstName"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              value={form.firstName}
              onChange={(e) =>
                setForm({ ...form, firstName: e.target.value })
              }
              className={cn(
                "h-10 w-full rounded-lg border border-zinc-300 bg-transparent px-3 text-sm",
                "focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                "dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-indigo-400"
              )}
              placeholder="Your first name"
            />
          </div>

          {/* Last Name */}
          <div className="space-y-2">
            <label
              htmlFor="lastName"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              value={form.lastName}
              onChange={(e) =>
                setForm({ ...form, lastName: e.target.value })
              }
              className={cn(
                "h-10 w-full rounded-lg border border-zinc-300 bg-transparent px-3 text-sm",
                "focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                "dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-indigo-400"
              )}
              placeholder="Your last name"
            />
          </div>

          {/* Email (read-only) */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              readOnly
              className={cn(
                "h-10 w-full cursor-not-allowed rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-500",
                "dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-400"
              )}
            />
            <p className="text-xs text-zinc-400">
              Email is managed by Clerk. Use the User Profile page to change it.
            </p>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <label
              htmlFor="bio"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Bio
            </label>
            <textarea
              id="bio"
              rows={3}
              value={loadingSettings ? "Loading..." : form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              disabled={loadingSettings}
              className={cn(
                "w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm",
                "focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20",
                "dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-indigo-400",
                loadingSettings && "animate-pulse"
              )}
              placeholder="Tell us about yourself..."
            />
            <p className="text-xs text-zinc-400">
              Persisted to database across all devices.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* ===== Notifications Section ===== */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-zinc-500" />
            <CardTitle>Notifications</CardTitle>
          </div>
          <CardDescription>
            Preferences persist to your database across all devices.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {([
            {
              label: "Email Notifications",
              key: "emailNotifications" as const,
              desc: "Receive updates via email",
            },
            {
              label: "Push Notifications",
              key: "pushNotifications" as const,
              desc: "Receive push notifications",
            },
            {
              label: "Weekly Digest",
              key: "weeklyDigest" as const,
              desc: "Get a weekly summary of activity",
            },
          ] as const).map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {item.label}
                </p>
                <p className="text-xs text-zinc-400">{item.desc}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={form[item.key]}
                disabled={loadingSettings}
                onClick={() =>
                  setForm({ ...form, [item.key]: !form[item.key] })
                }
                className={cn(
                  "relative h-6 w-11 rounded-full transition-colors",
                  form[item.key]
                    ? "bg-indigo-600"
                    : "bg-zinc-300 dark:bg-zinc-700",
                  loadingSettings && "opacity-50"
                )}
              >
                <span
                  className={cn(
                    "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white transition-transform shadow-sm",
                    form[item.key] && "translate-x-5"
                  )}
                />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* ===== Appearance Section ===== */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-zinc-500" />
            <CardTitle>Appearance</CardTitle>
          </div>
          <CardDescription>Customize your dashboard look</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Use the theme toggle button in the header to switch between light
            and dark mode.
          </p>
        </CardContent>
      </Card>

      {/* ===== Save Button + Status ===== */}
      <div className="flex items-center gap-3">
        <Button type="submit" isLoading={saving} disabled={loadingSettings}>
          <Save className="h-4 w-4" />
          {saving ? "Saving..." : "Save Changes"}
        </Button>
        {saved && (
          <span className="text-sm text-emerald-600 dark:text-emerald-400">
            Changes saved to database!
          </span>
        )}
        {error && (
          <span className="text-sm text-red-600 dark:text-red-400">
            {error}
          </span>
        )}
      </div>
    </form>
  )
}
