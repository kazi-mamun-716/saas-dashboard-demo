// ============================================================
// Notification Preferences — Per-Type Popup & Sound Toggles
// ============================================================
// Allows users to choose which notification types trigger
// browser pop-ups and which play a sound.
//
// Preferences are stored in localStorage (per-browser).
//
// Usage:
//   import { loadPreferences, savePreference, type NotificationPreferences }
//   const prefs = loadPreferences()
//   savePreference("invoice", "popup", false)  // disable popups for invoice
// ============================================================

export type NotificationType = "invoice" | "team_invite" | "team_join" | "plan_change"

export interface TypePreference {
  popup: boolean
  sound: boolean
}

export type NotificationPreferences = Record<NotificationType, TypePreference>

const STORAGE_KEY = "notifications-type-preferences"

/** Default preferences — everything enabled */
export const DEFAULT_PREFERENCES: NotificationPreferences = {
  invoice: { popup: true, sound: true },
  team_invite: { popup: true, sound: true },
  team_join: { popup: true, sound: true },
  plan_change: { popup: true, sound: true },
}

/** Human-readable labels for each notification type */
export const TYPE_LABELS: Record<NotificationType, string> = {
  invoice: "Invoices",
  team_invite: "Team Invites",
  team_join: "Team Member Joins",
  plan_change: "Plan Changes",
}

/** Human-readable descriptions */
export const TYPE_DESCRIPTIONS: Record<NotificationType, string> = {
  invoice: "Billing invoices and payment receipts",
  team_invite: "When you're invited to a team",
  team_join: "When someone joins your team",
  plan_change: "Subscription plan upgrades or downgrades",
}

/** Load preferences from localStorage */
export function loadPreferences(): NotificationPreferences {
  if (typeof window === "undefined") return { ...DEFAULT_PREFERENCES }
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return { ...DEFAULT_PREFERENCES }
    const parsed = JSON.parse(stored) as Partial<NotificationPreferences>
    // Merge with defaults to handle missing keys or new types
    const merged: NotificationPreferences = { ...DEFAULT_PREFERENCES }
    for (const key of Object.keys(DEFAULT_PREFERENCES) as NotificationType[]) {
      if (parsed[key]) {
        merged[key] = {
          popup: parsed[key]?.popup ?? DEFAULT_PREFERENCES[key].popup,
          sound: parsed[key]?.sound ?? DEFAULT_PREFERENCES[key].sound,
        }
      }
    }
    return merged
  } catch {
    return { ...DEFAULT_PREFERENCES }
  }
}

/** Persist a single preference change */
export function savePreference(
  type: NotificationType,
  channel: "popup" | "sound",
  value: boolean
): NotificationPreferences {
  const prefs = loadPreferences()
  prefs[type][channel] = value
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    // localStorage unavailable — silently ignore
  }
  return prefs
}

/** Persist full preferences object */
export function saveAllPreferences(prefs: NotificationPreferences): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    // localStorage unavailable — silently ignore
  }
}
