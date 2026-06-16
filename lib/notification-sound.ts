// ============================================================
// Notification Sound — Subtle Chime via Web Audio API
// ============================================================
// Generates a pleasant notification chime using the Web Audio API
// so no external audio files are needed.
//
// Usage:
//   import { playNotificationSound } from "@/lib/notification-sound"
//   playNotificationSound()
// ============================================================

let audioContext: AudioContext | null = null

/**
 * Get or create a shared AudioContext.
 * Browsers require a user gesture before creating an AudioContext,
 * so we lazy-initialize it on first call (which is always triggered
 * by a user interaction like clicking a button).
 */
function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    } catch {
      return null
    }
  }
  // Resume if suspended (browsers suspend AudioContext until user gesture)
  if (audioContext.state === "suspended") {
    audioContext.resume()
  }
  return audioContext
}

/**
 * Play a short, pleasant notification chime.
 * Uses two overlapping sine tones for a richer sound:
 * - Primary tone: C5 (523 Hz) for 150ms
 * - Secondary tone: E5 (659 Hz) for 100ms (starts slightly after primary)
 *
 * Sounds like a soft "ding-ding" — polite, not jarring.
 */
export function playNotificationSound(): void {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime

  // --- Primary tone (C5 - 523 Hz) ---
  const primaryOsc = ctx.createOscillator()
  const primaryGain = ctx.createGain()
  primaryOsc.type = "sine"
  primaryOsc.frequency.value = 523.25
  primaryGain.gain.setValueAtTime(0.3, now)
  primaryGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15)
  primaryOsc.connect(primaryGain)
  primaryGain.connect(ctx.destination)
  primaryOsc.start(now)
  primaryOsc.stop(now + 0.15)

  // --- Secondary tone (E5 - 659 Hz, slightly delayed) ---
  const secondaryOsc = ctx.createOscillator()
  const secondaryGain = ctx.createGain()
  secondaryOsc.type = "sine"
  secondaryOsc.frequency.value = 659.25
  secondaryGain.gain.setValueAtTime(0.2, now + 0.05)
  secondaryGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
  secondaryOsc.connect(secondaryGain)
  secondaryGain.connect(ctx.destination)
  secondaryOsc.start(now + 0.05)
  secondaryOsc.stop(now + 0.18)
}
