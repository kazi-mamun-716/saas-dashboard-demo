// ============================================================
// Settings API — User Preferences via Supabase
// ============================================================
// GET   /api/settings?userId=xxx → Get user settings
// POST  /api/settings            → Create/update user settings
//
// Falls back to in-memory if Supabase is not configured.
// ============================================================

import { NextRequest, NextResponse } from "next/server"
import {
  getUserSettings,
  upsertUserSettings,
} from "@/lib/db"

/** GET — Get settings for a user */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json(
        { error: "userId query parameter is required" },
        { status: 400 }
      )
    }

    const settings = await getUserSettings(userId)
    return NextResponse.json(settings)
  } catch (error) {
    console.error("Failed to fetch settings:", error)
    return NextResponse.json(
      { error: "Failed to fetch settings" },
      { status: 500 }
    )
  }
}

/** POST — Create or update user settings */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      userId,
      bio,
      emailNotifications,
      pushNotifications,
      weeklyDigest,
    } = body

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      )
    }

    await upsertUserSettings({
      userId,
      bio: bio || "",
      emailNotifications: emailNotifications ?? true,
      pushNotifications: pushNotifications ?? false,
      weeklyDigest: weeklyDigest ?? true,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to save settings:", error)
    return NextResponse.json(
      { error: "Failed to save settings" },
      { status: 500 }
    )
  }
}
