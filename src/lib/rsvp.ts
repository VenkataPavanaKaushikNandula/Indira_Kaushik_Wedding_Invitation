import { wedding } from '../config/wedding'

export type Attendance = 'Attending' | 'Not attending' | 'Not sure'

export type RsvpPayload = {
  submissionId: string
  /** Same key = same guest updating their answer (replaces their row) */
  guestKey: string
  guestName: string
  familyName: string
  phone: string
  attendance: Attendance
  numberAttending: number
  /** reception answer (undefined when the invitation has no reception) */
  receptionAttendance?: Attendance
  receptionNumberAttending: number
  guestNames: string
  dietary: string
  message: string
  event: string
  /** spam traps — must stay empty / be large enough */
  website: string
  elapsedMs: number
  page: string
}

export type SubmitResult = { ok: true; duplicate?: boolean } | { ok: false; error: string }

export function newSubmissionId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

/**
 * Sends the RSVP to the Google Apps Script Web App.
 *
 * Content-Type is text/plain so the browser sends a "simple" request
 * with no CORS pre-flight (Apps Script cannot answer pre-flights).
 * Apps Script then redirects to googleusercontent.com, which returns
 * our JSON with permissive CORS headers, so we can read the result.
 */
export async function submitRsvp(payload: RsvpPayload): Promise<SubmitResult> {
  const endpoint = wedding.rsvp.endpoint.trim()
  if (!endpoint) return { ok: false, error: 'RSVP is not connected yet.' }

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 20_000)
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: controller.signal,
    })
    const text = await res.text()
    let data: { ok?: boolean; duplicate?: boolean; error?: string } = {}
    try {
      data = JSON.parse(text)
    } catch {
      // A sign-in page instead of JSON means the script isn't deployed for "Anyone".
      return { ok: false, error: 'The RSVP service is not set up correctly.' }
    }
    if (data.ok) return { ok: true, duplicate: data.duplicate }
    return { ok: false, error: data.error || 'Something went wrong.' }
  } catch (err) {
    if ((err as Error).name === 'AbortError') return { ok: false, error: 'The request timed out.' }
    return { ok: false, error: navigator.onLine ? 'Could not reach the RSVP service.' : 'You appear to be offline.' }
  } finally {
    window.clearTimeout(timer)
  }
}

const STORE_KEY = 'wedding-rsvp-v1'

export type Remembered = {
  name: string
  attendance: Attendance
  count: number
  receptionAttendance?: Attendance
  receptionCount?: number
  guestKey: string
  /** the rest of the form, so "Change my answer" refills everything */
  familyName?: string
  phone?: string
  guestNames?: string
  dietary?: string
  message?: string
}

export function rememberSubmission(r: Remembered) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ ...r, at: Date.now() }))
  } catch {
    /* storage unavailable — fine */
  }
}

export function previousSubmission(): Remembered | null {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function forgetSubmission() {
  try {
    localStorage.removeItem(STORE_KEY)
  } catch {
    /* ignore */
  }
}
