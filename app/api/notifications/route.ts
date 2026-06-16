// ============================================================
// Notifications API — Persisted via Supabase
// ============================================================
// GET   /api/notifications       → List all notifications
// POST  /api/notifications       → Create notification (+ optional email)
// PATCH /api/notifications       → Mark notification(s) as read
//
// Falls back to in-memory if Supabase is not configured.
// ============================================================

import { NextRequest, NextResponse } from "next/server"
import {
  createNotification,
  getAllNotifications,
  markNotificationRead,
  markAllNotificationsRead,
} from "@/lib/db"
import {
  sendInvoiceEmail,
  sendTeamInviteEmail,
  sendPlanChangeEmail,
} from "@/lib/email"

/** GET — Return all notifications (newest first) */
export async function GET() {
  try {
    const notifications = await getAllNotifications()
    return NextResponse.json({ notifications })
  } catch (error) {
    console.error("Failed to fetch notifications:", error)
    return NextResponse.json(
      { error: "Failed to fetch notifications" },
      { status: 500 }
    )
  }
}

/** POST — Create a new notification */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      type,
      title,
      message,
      email,
      invoiceId,
      amount,
      status,
      inviterName,
      orgName,
      newPlan,
    } = body

    // Persist notification to database
    const notification = await createNotification(type, title, message)

    // Send transactional email based on type
    if (email) {
      try {
        switch (type) {
          case "invoice":
            await sendInvoiceEmail(
              email,
              invoiceId || "N/A",
              amount || 0,
              status || "paid"
            )
            break
          case "team_invite":
            await sendTeamInviteEmail(
              email,
              inviterName || "A team member",
              orgName || "your organization"
            )
            break
          case "plan_change":
            await sendPlanChangeEmail(email, newPlan || "Pro")
            break
        }
      } catch {
        // Email sending is best-effort
        console.warn("Email notification failed (this is ok)")
      }
    }

    return NextResponse.json({ notification }, { status: 201 })
  } catch (error) {
    console.error("Failed to create notification:", error)
    return NextResponse.json(
      { error: "Failed to create notification" },
      { status: 500 }
    )
  }
}

/** PATCH — Mark notification(s) as read */
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, all } = body

    if (all) {
      await markAllNotificationsRead()
    } else if (id) {
      await markNotificationRead(id)
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: "Failed to update notification" },
      { status: 500 }
    )
  }
}
