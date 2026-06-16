// ============================================================
// Email Service — Resend Transactional Email Client
// ============================================================
// Sends transactional emails for:
// - Invoice generated / payment received
// - Team member invited
// - New member joined organization
//
// Falls back gracefully if RESEND_API_KEY is not set.
// ============================================================

import { Resend } from "resend"

// Initialize Resend client (safe to call without API key — will fail gracefully)
const resendApiKey = process.env.RESEND_API_KEY
const resend = resendApiKey ? new Resend(resendApiKey) : null

/** Default sender email — configure in Resend dashboard */
const FROM_EMAIL = "notifications@saasdashboard.demo"

// ============ Shared Types ============

export interface AppNotification {
  id: string
  type: "invoice" | "team_invite" | "team_join" | "plan_change"
  title: string
  message: string
  emailSent: boolean
  timestamp: Date
  read: boolean
}

// ============ Email sending via Resend ============

interface EmailPayload {
  to: string
  subject: string
  html: string
}

/**
 * Send a transactional email via Resend.
 * Gracefully skips if RESEND_API_KEY is not configured.
 */
async function sendEmail(
  payload: EmailPayload
): Promise<boolean> {
  if (!resend) {
    console.info(
      "[Email] RESEND_API_KEY not configured — skipping email send.\n" +
        `  To: ${payload.to}\n  Subject: ${payload.subject}`
    )
    return false
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
    })
    return true
  } catch (error) {
    console.error("[Email] Failed to send via Resend:", error)
    return false
  }
}

/** Send an invoice notification email */
export async function sendInvoiceEmail(
  to: string,
  invoiceId: string,
  amount: number,
  status: string
): Promise<boolean> {
  return sendEmail({
    to,
    subject: `Invoice ${invoiceId} — ${status === "paid" ? "Payment Received" : "Payment Required"}`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #6366f1;">SaaS Dashboard</h2>
        <p>Your invoice <strong>${invoiceId}</strong> has been generated.</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr><td style="padding: 8px; color: #71717a;">Amount</td><td style="padding: 8px; font-weight: bold;">$${amount}</td></tr>
          <tr><td style="padding: 8px; color: #71717a;">Status</td><td style="padding: 8px; font-weight: bold; text-transform: capitalize;">${status}</td></tr>
          <tr><td style="padding: 8px; color: #71717a;">Invoice</td><td style="padding: 8px; font-weight: bold;">${invoiceId}</td></tr>
        </table>
        <p style="color: #71717a; font-size: 14px;">View details in your <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/billing" style="color: #6366f1;">billing dashboard</a>.</p>
      </div>
    `,
  })
}

/** Send a team invitation email */
export async function sendTeamInviteEmail(
  to: string,
  inviterName: string,
  orgName: string
): Promise<boolean> {
  return sendEmail({
    to,
    subject: `You're invited to join ${orgName} on SaaS Dashboard`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #6366f1;">SaaS Dashboard</h2>
        <p><strong>${inviterName}</strong> has invited you to join <strong>${orgName}</strong>.</p>
        <p style="color: #71717a; font-size: 14px;">Click the link below to accept the invitation and get started.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/team" 
           style="display: inline-block; background: #6366f1; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 16px 0;">
          View Invitation
        </a>
      </div>
    `,
  })
}

/** Send a plan change confirmation email */
export async function sendPlanChangeEmail(
  to: string,
  newPlan: string
): Promise<boolean> {
  return sendEmail({
    to,
    subject: `Your plan has been changed to ${newPlan}`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #6366f1;">SaaS Dashboard</h2>
        <p>Your subscription plan has been updated to <strong>${newPlan}</strong>.</p>
        <p style="color: #71717a; font-size: 14px;">
          View your updated billing details in the 
          <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard/billing" style="color: #6366f1;">billing dashboard</a>.
        </p>
      </div>
    `,
  })
}
