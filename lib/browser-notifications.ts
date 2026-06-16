// ============================================================
// Browser Notification API — Push Notifications
// ============================================================
// Wraps the browser Notification API with permission management,
// deduplication, and fallback handling.
//
// Usage:
//   import { requestPermission, showBrowserNotification } from "@/lib/browser-notifications"
//
//   // Request permission (user gesture required)
//   await requestPermission()
//
//   // Show a notification
//   showBrowserNotification("New invoice", { body: "$29.00 charged" })
// ============================================================

export type NotificationPermissionState = "default" | "granted" | "denied" | "unsupported"

/**
 * Get the current browser notification permission state.
 * Returns "unsupported" if the Notification API is not available.
 */
export function getPermissionState(): NotificationPermissionState {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported"
  }
  return Notification.permission as NotificationPermissionState
}

/**
 * Request permission to show browser notifications.
 * Must be called from a user gesture (click, tap).
 *
 * @returns The new permission state after the user's decision.
 */
export async function requestPermission(): Promise<NotificationPermissionState> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported"
  }

  if (Notification.permission === "granted") {
    return "granted"
  }

  if (Notification.permission === "denied") {
    return "denied"
  }

  try {
    const result = await Notification.requestPermission()
    return result as NotificationPermissionState
  } catch {
    return "denied"
  }
}

/**
 * Show a browser notification.
 *
 * @param title - Notification title (required)
 * @param options - Standard NotificationOptions (body, icon, tag, etc.)
 * @returns true if the notification was shown, false otherwise
 *
 * The `tag` option is recommended for deduplication — if a notification
 * with the same tag exists, it will be replaced rather than duplicated.
 */
export function showBrowserNotification(
  title: string,
  options?: NotificationOptions
): boolean {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return false
  }

  if (Notification.permission !== "granted") {
    return false
  }

  try {
    const notification = new Notification(title, {
      icon: "/favicon.ico",
      ...options,
    })

    // Focus the tab when the notification is clicked
    notification.onclick = () => {
      window.focus()
      notification.close()
    }

    // Auto-close after 8 seconds
    setTimeout(() => notification.close(), 8000)

    return true
  } catch {
    return false
  }
}
