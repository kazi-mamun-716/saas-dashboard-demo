// ============================================================
// NotificationCenter — In-App Notification Feed (Realtime)
// ============================================================
// Uses Supabase Realtime WebSocket for instant updates when
// a new notification is inserted. Falls back to 10s polling
// if Supabase is not configured.
//
// Supports:
// - Real-time inserts via Supabase Realtime
// - Polling fallback (10s interval)
// - Mark single / mark all as read
// - Email sent indicator
// ============================================================

"use client"

import {
  Receipt,
  UserPlus,
  RefreshCw,
  CheckCheck,
  Loader2,
  Mail,
  Bell,
  BellRing,
  BellOff,
  Volume2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { formatRelativeTime } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { useRealtimeNotifications } from "@/hooks/use-realtime-notifications"
import { NotificationPreferences } from "@/components/dashboard/notification-preferences"

const typeIcons: Record<string, typeof Receipt> = {
  invoice: Receipt,
  team_invite: UserPlus,
  team_join: UserPlus,
  plan_change: RefreshCw,
}

const typeColors: Record<string, string> = {
  invoice:
    "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
  team_invite:
    "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
  team_join:
    "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400",
  plan_change:
    "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400",
}

/**
 * Notification center with Supabase Realtime subscription.
 * Notifications appear instantly when created (no polling needed
 * when Supabase is configured).
 *
 * @example
 * <NotificationCenter />
 */
export function NotificationCenter() {
  const {
    notifications,
    unreadCount,
    loading,
    error,
    markRead,
    markAllRead,
    refresh,
    permissionState,
    requestPermission,
    preferences,
    setPreferences,
  } = useRealtimeNotifications()

  return (
    <div className="space-y-6">
      {/* ===== Header ===== */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BellRing className="h-5 w-5 text-zinc-500" />
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Notifications
          </h3>
          {unreadCount > 0 && (
            <Badge variant="info" className="ml-1">
              {unreadCount} new
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {/* ===== Browser notification permission toggle ===== */}
          {permissionState === "default" && (
            <Button
              variant="outline"
              size="sm"
              onClick={requestPermission}
              className="gap-1.5"
            >
              <BellOff className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Enable pop-ups</span>
            </Button>
          )}
          {permissionState === "granted" && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400">
              <Volume2 className="h-3 w-3" />
              <span className="hidden sm:inline">Push on</span>
            </span>
          )}
          {permissionState === "denied" && (
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 dark:bg-amber-950/30 dark:text-amber-400">
              <BellOff className="h-3 w-3" />
              <span className="hidden sm:inline">Blocked</span>
            </span>
          )}
          {permissionState === "unsupported" && (
            <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <BellOff className="h-3 w-3" />
              <span className="hidden sm:inline">Unsupported</span>
            </span>
          )}


          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllRead}>
              <CheckCheck className="mr-1.5 h-4 w-4" />
              Mark all read
            </Button>
          )}
        </div>
      </div>

      {/* ===== Per-Type Notification Preferences ===== */}
      <NotificationPreferences onPreferencesChange={setPreferences} />

      {/* ===== Status bar ===== */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {loading
            ? "Loading..."
            : notifications.length === 0
              ? "No notifications yet"
              : `${notifications.length} total`}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={refresh}
          disabled={loading}
        >
          <Loader2
            className={cn("mr-1.5 h-3.5 w-3.5", loading && "animate-spin")}
          />
          Refresh
        </Button>
      </div>

      {/* ===== Notification list ===== */}
      <div className="space-y-2">
        {loading && notifications.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-5 w-5 animate-spin text-zinc-400" />
          </div>
        ) : error ? (
          <Card>
            <CardContent className="flex flex-col items-center py-12">
              <Bell className="mb-3 h-10 w-10 text-zinc-300 dark:text-zinc-600" />
              <p className="text-sm text-zinc-400">{error}</p>
            </CardContent>
          </Card>
        ) : notifications.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center py-12">
              <Bell className="mb-3 h-10 w-10 text-zinc-300 dark:text-zinc-600" />
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                No notifications yet
              </p>
              <p className="text-xs text-zinc-400">
                They will appear here in real time when invoices are generated
                or team members join.
              </p>
            </CardContent>
          </Card>
        ) : (
          notifications.map((notification) => {
            const Icon = typeIcons[notification.type] || Bell
            return (
              <div
                key={notification.id}
                className={cn(
                  "flex items-start gap-3 rounded-lg border p-4 transition-colors",
                  notification.read
                    ? "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                    : "border-indigo-200 bg-indigo-50/50 dark:border-indigo-800 dark:bg-indigo-950/20",
                  "hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                )}
              >
                {/* Type icon */}
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                    typeColors[notification.type]
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={cn(
                        "text-sm font-medium",
                        notification.read
                          ? "text-zinc-700 dark:text-zinc-300"
                          : "text-zinc-900 dark:text-zinc-100"
                      )}
                    >
                      {notification.title}
                    </p>
                    <div className="flex shrink-0 items-center gap-1">
                      {notification.emailSent && (
                        <Mail
                          className="h-3.5 w-3.5 text-emerald-500"
                          aria-label="Email sent"
                        />
                      )}
                      {!notification.read && (
                        <span className="h-2 w-2 rounded-full bg-indigo-500" />
                      )}
                    </div>
                  </div>
                  <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                    {notification.message}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-xs text-zinc-400">
                      {formatRelativeTime(new Date(notification.timestamp))}
                    </span>
                    {!notification.read && (
                      <button
                        onClick={() => markRead(notification.id)}
                        className="text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                      >
                        Mark read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
