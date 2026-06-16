// ============================================================
// useRealtimeNotifications — Supabase Realtime + Polling Fallback
// ============================================================
// Subscribes to INSERT events on the notifications table via
// Supabase Realtime WebSocket. Falls back to 10s polling if
// Supabase is not configured.
//
// Triggers:
// - Browser push notifications (via the Notification API)
// - Subtle notification sound (via Web Audio API, no files needed)
// Both respect per-type preferences (which types trigger popup and/or sound).
//
// Returns: { notifications, unreadCount, loading, error, markRead, markAllRead, permissionState, requestPermission, preferences, setPreferences }
// ============================================================

"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import type { RealtimeChannel } from "@supabase/supabase-js"
import { getBrowserClient } from "@/lib/supabase"
import {
  getPermissionState,
  requestPermission as requestBrowserPermission,
  showBrowserNotification,
  type NotificationPermissionState,
} from "@/lib/browser-notifications"
import { playNotificationSound } from "@/lib/notification-sound"
import {
  loadPreferences,
  saveAllPreferences,
  type NotificationPreferences,
  type NotificationType,
} from "@/lib/notification-preferences"

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  emailSent: boolean
  timestamp: string
  read: boolean
}

/**
 * Hook that provides real-time notifications via Supabase Realtime,
 * with automatic fallback to polling if Supabase is not configured.
 * Triggers browser push notifications + sound for newly arriving items,
 * respecting per-type user preferences.
 */
export function useRealtimeNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [permissionState, setPermissionState] = useState<NotificationPermissionState>("default")
  const [preferences, setPreferencesState] = useState<NotificationPreferences>(loadPreferences)
  const channelRef = useRef<RealtimeChannel | null>(null)
  const pollingRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const seenIdsRef = useRef<Set<string>>(new Set())
  const preferencesRef = useRef(preferences)
  preferencesRef.current = preferences

  // ============ Initialize permission state ============
  useEffect(() => {
    setPermissionState(getPermissionState())
  }, [])

  // ============ Preferences setter with persistence ============
  const setPreferences = useCallback((prefs: NotificationPreferences) => {
    setPreferencesState(prefs)
    saveAllPreferences(prefs)
  }, [])

  // ============ Show browser notification for a new item ============
  // Respects per-type popup preference
  const notifyBrowser = useCallback((notification: Notification) => {
    const prefs = preferencesRef.current[notification.type]
    if (!prefs?.popup) return
    showBrowserNotification(notification.title, {
      body: notification.message,
      tag: `notif-${notification.id}`,
    })
  }, [])

  // ============ Play notification sound for a new item ============
  // Respects per-type sound preference
  const notifySound = useCallback((notification: Notification) => {
    const prefs = preferencesRef.current[notification.type]
    if (!prefs?.sound) return
    playNotificationSound()
  }, [])

  // ============ Track newly added notifications ============
  // Whenever the notifications list grows with unseen IDs, trigger
  // a browser notification (works for both Realtime and polling paths).
  //
  // IMPORTANT: On the very first fetch, we only populate the seen IDs
  // ref WITHOUT firing notifications — that would flood the user with
  // browser pop-ups for every historical notification on page load.
  useEffect(() => {
    // First fetch: silently populate seen IDs, don't notify for history
    if (seenIdsRef.current.size === 0 && notifications.length > 0) {
      notifications.forEach((n) => seenIdsRef.current.add(n.id))
      return
    }

    // Subsequent additions: new notifications that arrived via Realtime
    // or polling get a browser notification + sound (per preferences)
    for (const n of notifications) {
      if (!seenIdsRef.current.has(n.id)) {
        seenIdsRef.current.add(n.id)
        if (!n.read) {
          notifyBrowser(n)
          notifySound(n)
        }
      }
    }
  }, [notifications, notifyBrowser, notifySound])

  // ============ Fetch all notifications from API ============
  const fetchAll = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications")
      if (!res.ok) throw new Error("Failed to fetch")
      const data = await res.json()
      setNotifications(data.notifications || [])
      setError(null)
    } catch {
      setError("Could not load notifications")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const browserClient = getBrowserClient()

    // ---- Initial load ----
    fetchAll()

    if (browserClient) {
      // === Supabase Realtime: subscribe to INSERT events ===
      const channel = browserClient
        .channel("notifications-realtime")
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "notifications",
          },
          (payload) => {
            // New notification arrived — add it to the top of the list
            const newNotif = payload.new as Record<string, unknown>
            setNotifications((prev) => [
              {
                id: String(newNotif.id),
                type: newNotif.type as Notification["type"],
                title: (newNotif.title as string) || "",
                message: (newNotif.message as string) || "",
                emailSent: (newNotif.email_sent as boolean) || false,
                timestamp: (newNotif.created_at as string) || new Date().toISOString(),
                read: (newNotif.is_read as boolean) || false,
              },
              ...prev,
            ])
          }
        )
        .subscribe()

      channelRef.current = channel
    } else {
      // === Fallback: poll every 10 seconds ===
      pollingRef.current = setInterval(fetchAll, 10000)
    }

    return () => {
      // Cleanup
      if (channelRef.current) {
        browserClient?.removeChannel(channelRef.current)
      }
      if (pollingRef.current) {
        clearInterval(pollingRef.current)
      }
    }
  }, [fetchAll])

  // ============ Mark single notification as read ============
  const markRead = useCallback(async (id: string) => {
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  // ============ Mark all notifications as read ============
  const markAllRead = useCallback(async () => {
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ all: true }),
    })
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  // ============ Wrapped permission request ============
  const requestPermissionForNotifications = useCallback(async () => {
    const state = await requestBrowserPermission()
    setPermissionState(state)
    return state
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markRead,
    markAllRead,
    refresh: fetchAll,
    permissionState,
    requestPermission: requestPermissionForNotifications,
    preferences,
    setPreferences,
  }
}
