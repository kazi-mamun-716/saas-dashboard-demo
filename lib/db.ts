// ============================================================
// Database Operations — Typed CRUD for Notifications & Settings
// ============================================================
// Falls back to in-memory storage if Supabase is not configured.
// This allows the dashboard to work without a database for demo,
// while automatically using Postgres when Supabase env vars are set.
// ============================================================

import { supabase, isSupabaseConfigured } from "./supabase"
import type { AppNotification } from "./email"

// ============ Types ============

export interface UserSettings {
  userId: string
  bio: string
  emailNotifications: boolean
  pushNotifications: boolean
  weeklyDigest: boolean
}

interface DbNotification {
  id: number
  type: string
  title: string
  message: string
  email_sent: boolean
  created_at: string
  is_read: boolean
}

// ============ In-Memory Fallback Store ============

interface MemNotification {
  id: string
  type: AppNotification["type"]
  title: string
  message: string
  emailSent: boolean
  timestamp: Date
  read: boolean
}

const memNotifications: MemNotification[] = []
let memCounter = 0
const memSettings = new Map<string, UserSettings>()

// ============ Notifications ============

/** Create a notification */
export async function createNotification(
  type: AppNotification["type"],
  title: string,
  message: string
): Promise<AppNotification> {
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from("notifications")
      .insert({ type, title, message })
      .select()
      .single()

    if (error) throw error
    return mapDbNotification(data as DbNotification)
  }

  // In-memory fallback
  memCounter++
  const n: MemNotification = {
    id: `mem-${memCounter}`,
    type,
    title,
    message,
    emailSent: false,
    timestamp: new Date(),
    read: false,
  }
  memNotifications.unshift(n)
  return {
    id: n.id,
    type: n.type,
    title: n.title,
    message: n.message,
    emailSent: n.emailSent,
    timestamp: n.timestamp,
    read: n.read,
  }
}

/** Get all notifications (newest first) */
export async function getAllNotifications(): Promise<AppNotification[]> {
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from("notifications")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(50)

    if (error) throw error
    return (data as DbNotification[]).map(mapDbNotification)
  }

  // In-memory fallback
  return memNotifications.map((n) => ({
    id: n.id,
    type: n.type,
    title: n.title,
    message: n.message,
    emailSent: n.emailSent,
    timestamp: n.timestamp,
    read: n.read,
  }))
}

/** Mark a single notification as read */
export async function markNotificationRead(id: string): Promise<void> {
  if (isSupabaseConfigured() && supabase) {
    // Handle both numeric (DB) and "mem-" prefixed IDs gracefully
    const numId = Number(id)
    if (!isNaN(numId)) {
      await supabase
        .from("notifications")
        .update({ is_read: true })
        .eq("id", numId)
    }
    return
  }

  // In-memory fallback
  const notif = memNotifications.find((n) => n.id === id)
  if (notif) notif.read = true
}

/** Mark all notifications as read */
export async function markAllNotificationsRead(): Promise<void> {
  if (isSupabaseConfigured() && supabase) {
    await supabase.from("notifications").update({ is_read: true }).neq("id", 0)
    return
  }

  // In-memory fallback
  memNotifications.forEach((n) => (n.read = true))
}

// ============ User Settings ============

/** Get user settings, creating defaults if none exist */
export async function getUserSettings(
  userId: string
): Promise<UserSettings> {
  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from("user_settings")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle()

    if (error) throw error

    if (data) {
      return {
        userId: data.user_id,
        bio: data.bio,
        emailNotifications: data.email_notifications,
        pushNotifications: data.push_notifications,
        weeklyDigest: data.weekly_digest,
      }
    }

    // No settings found → insert defaults
    return createDefaultSettings(userId)
  }

  // In-memory fallback
  const existing = memSettings.get(userId)
  if (existing) return existing

  const defaults: UserSettings = {
    userId,
    bio: "",
    emailNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
  }
  memSettings.set(userId, defaults)
  return defaults
}

/** Upsert user settings */
export async function upsertUserSettings(
  settings: UserSettings
): Promise<void> {
  if (isSupabaseConfigured() && supabase) {
    await supabase.from("user_settings").upsert(
      {
        user_id: settings.userId,
        bio: settings.bio,
        email_notifications: settings.emailNotifications,
        push_notifications: settings.pushNotifications,
        weekly_digest: settings.weeklyDigest,
      },
      { onConflict: "user_id" }
    )
    return
  }

  // In-memory fallback
  memSettings.set(settings.userId, settings)
}

// ============ Helpers ============

async function createDefaultSettings(userId: string): Promise<UserSettings> {
  const defaults: UserSettings = {
    userId,
    bio: "",
    emailNotifications: true,
    pushNotifications: false,
    weeklyDigest: true,
  }

  if (isSupabaseConfigured() && supabase) {
    await supabase.from("user_settings").insert({
      user_id: userId,
      bio: "",
      email_notifications: true,
      push_notifications: false,
      weekly_digest: true,
    })
  } else {
    memSettings.set(userId, defaults)
  }

  return defaults
}

function mapDbNotification(n: DbNotification): AppNotification {
  return {
    id: String(n.id),
    type: n.type as AppNotification["type"],
    title: n.title,
    message: n.message,
    emailSent: n.email_sent,
    timestamp: new Date(n.created_at),
    read: n.is_read,
  }
}
