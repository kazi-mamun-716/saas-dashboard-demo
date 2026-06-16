// ============================================================
// NotificationPreferences — Per-Type Popup & Sound Settings
// ============================================================
// Lets users choose which notification types trigger browser
// pop-ups and which play a sound.
// Preferences are persisted to localStorage.
// ============================================================

"use client"

import { useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import {
  Bell,
  BellOff,
  Volume2,
  VolumeX,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  loadPreferences,
  saveAllPreferences,
  DEFAULT_PREFERENCES,
  TYPE_LABELS,
  TYPE_DESCRIPTIONS,
  type NotificationPreferences,
  type NotificationType,
} from "@/lib/notification-preferences"

interface NotificationPreferencesProps {
  /** Called whenever preferences change, so parent can consume them */
  onPreferencesChange?: (prefs: NotificationPreferences) => void
}

/**
 * Notification type preference toggles.
 * Each notification type (Invoice, Team Invite, etc.) has two toggles:
 * - Popup: show browser notification
 * - Sound: play the notification chime
 *
 * @example
 * <NotificationPreferences onPreferencesChange={(prefs) => setPrefs(prefs)} />
 */
export function NotificationPreferences({ onPreferencesChange }: NotificationPreferencesProps) {
  const [preferences, setPreferencesState] = useState<NotificationPreferences>(loadPreferences)

  const updatePreference = useCallback(
    (type: NotificationType, channel: "popup" | "sound") => {
      setPreferencesState((prev) => {
        const updated = { ...prev }
        updated[type] = { ...updated[type], [channel]: !updated[type][channel] }
        saveAllPreferences(updated)
        // Notify parent about the change
        onPreferencesChange?.(updated)
        return updated
      })
    },
    [onPreferencesChange]
  )

  const resetToDefaults = useCallback(() => {
    setPreferencesState({ ...DEFAULT_PREFERENCES })
    saveAllPreferences({ ...DEFAULT_PREFERENCES })
    onPreferencesChange?.({ ...DEFAULT_PREFERENCES })
  }, [onPreferencesChange])

  const types = Object.keys(DEFAULT_PREFERENCES) as NotificationType[]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>
              Choose which notification types trigger browser pop-ups and sounds
            </CardDescription>
          </div>
          <button
            type="button"
            onClick={resetToDefaults}
            className="rounded-md px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          >
            Reset to defaults
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {types.map((type) => {
          const pref = preferences[type]
          return (
            <div
              key={type}
              className="flex items-center justify-between rounded-lg border border-zinc-200 p-3 dark:border-zinc-800"
            >
              {/* Type label and description */}
              <div className="min-w-0 flex-1 pr-4">
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                  {TYPE_LABELS[type]}
                </p>
                <p className="text-xs text-zinc-400">{TYPE_DESCRIPTIONS[type]}</p>
              </div>

              {/* Toggles */}
              <div className="flex shrink-0 items-center gap-3">
                {/* Popup toggle */}
                <button
                  type="button"
                  onClick={() => updatePreference(type, "popup")}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors",
                    pref.popup
                      ? "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-400"
                      : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-500"
                  )}
                  title={pref.popup ? "Disable pop-up for this type" : "Enable pop-up for this type"}
                >
                  {pref.popup ? (
                    <Bell className="h-3 w-3" />
                  ) : (
                    <BellOff className="h-3 w-3" />
                  )}
                  <span className="hidden sm:inline">{pref.popup ? "Pop-up" : "No pop-up"}</span>
                </button>

                {/* Sound toggle */}
                <button
                  type="button"
                  onClick={() => updatePreference(type, "sound")}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors",
                    pref.sound
                      ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400"
                      : "bg-zinc-100 text-zinc-400 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-500"
                  )}
                  title={pref.sound ? "Mute sound for this type" : "Enable sound for this type"}
                >
                  {pref.sound ? (
                    <Volume2 className="h-3 w-3" />
                  ) : (
                    <VolumeX className="h-3 w-3" />
                  )}
                  <span className="hidden sm:inline">{pref.sound ? "Sound" : "Muted"}</span>
                </button>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
