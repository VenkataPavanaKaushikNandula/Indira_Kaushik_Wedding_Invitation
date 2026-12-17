import { wedding } from '../config/wedding'

/** True when a config value should be shown */
export const has = (v: unknown): boolean =>
  Array.isArray(v) ? v.some(has) : typeof v === 'string' ? v.trim().length > 0 : Boolean(v)

export const filled = (arr: string[]) => arr.filter((s) => has(s))

/** Couple in the configured order */
export function couple() {
  const g = { ...wedding.groom, role: 'groom' as const }
  const b = { ...wedding.bride, role: 'bride' as const }
  return wedding.nameOrder === 'bride' ? [b, g] : [g, b]
}

/** "Pavana Kaushik & Lakshmi Indira" (only names that are filled in) */
export function coupleLine(sep = ' & ') {
  return filled(couple().map((p) => p.displayName || p.fullName)).join(sep)
}

const toCalStamp = (iso: string) =>
  new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

const validDate = (iso: string) => has(iso) && !Number.isNaN(new Date(iso).getTime())

/** One event on the invitation, ready for calendars */
export type CalEvent = {
  key: 'wedding' | 'reception'
  title: string
  startISO: string
  endISO: string
  location: string
  details: string[]
  reminder: string
}

function names() {
  return coupleLine(' & ')
}

/** The wedding (muhurtham) as a calendar event */
export function weddingEvent(): CalEvent {
  const c = wedding.ceremony
  const v = wedding.venue
  const end = validDate(c.endISO)
    ? c.endISO
    : validDate(c.muhurthamISO)
      ? new Date(new Date(c.muhurthamISO).getTime() + 3 * 3600_000).toISOString()
      : ''
  return {
    key: 'wedding',
    title: names() ? `${c.eventName} · ${names()}` : c.eventName,
    startISO: validDate(c.startISO) ? c.startISO : c.muhurthamISO,
    endISO: end,
    location: filled([v.name, ...v.addressLines]).join(', '),
    details: filled([c.muhurthamTime && `Muhurtham: ${c.muhurthamTime} ${c.timeZoneName}`]),
    reminder: 'Wedding tomorrow',
  }
}

/** The reception as a calendar event */
export function receptionEvent(): CalEvent {
  const r = wedding.reception
  return {
    key: 'reception',
    title: names() ? `${r.eventName} · ${names()}` : r.eventName,
    startISO: r.startISO,
    endISO: r.endISO,
    location: filled([r.venueName, r.hall, ...r.addressLines]).join(', '),
    details: filled([r.timeDisplay && `${r.timeDisplay} ${wedding.ceremony.timeZoneName}`]),
    reminder: 'Reception tomorrow',
  }
}

export const hasReception = () => wedding.reception.enabled && validDate(wedding.reception.startISO)

export function canMakeCalendar(ev: CalEvent = weddingEvent()) {
  return validDate(ev.startISO) && validDate(ev.endISO)
}

export function googleCalendarUrl(pageUrl: string, ev: CalEvent = weddingEvent()) {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: ev.title,
    dates: `${toCalStamp(ev.startISO)}/${toCalStamp(ev.endISO)}`,
    details: filled([...ev.details, pageUrl && `Invitation: ${pageUrl}`]).join('\n'),
    location: ev.location,
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}

/** Downloads an .ics file (Apple Calendar / Outlook) with one or more events */
export function downloadIcs(pageUrl: string, events: CalEvent[] = [weddingEvent()]) {
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, (m) => `\\${m}`)
  const vevents = events.filter((ev) => canMakeCalendar(ev)).flatMap((ev) => [
    'BEGIN:VEVENT',
    `UID:${toCalStamp(ev.startISO)}-${ev.key}@invitation`,
    `DTSTAMP:${toCalStamp(new Date().toISOString())}`,
    `DTSTART:${toCalStamp(ev.startISO)}`,
    `DTEND:${toCalStamp(ev.endISO)}`,
    `SUMMARY:${esc(ev.title)}`,
    `LOCATION:${esc(ev.location)}`,
    `DESCRIPTION:${esc(filled([...ev.details, pageUrl]).join('\n'))}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(ev.reminder)}`,
    'END:VALARM',
    'END:VEVENT',
  ])
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', ...vevents, 'END:VCALENDAR'].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = events.length > 1 ? 'wedding-events.ics' : `${events[0]?.key || 'wedding'}.ics`
  document.body.appendChild(a)
  a.click()
  setTimeout(() => {
    URL.revokeObjectURL(a.href)
    a.remove()
  }, 0)
}

export function pageUrl() {
  return window.location.href.split('#')[0].split('?')[0]
}

export function whatsappShareUrl(url: string) {
  const c = wedding.ceremony
  const text = filled([
    wedding.text.headingTelugu,
    coupleLine(' & ') && `You are warmly invited to the wedding of ${coupleLine(' & ')}`,
    filled([c.dateDisplay, c.muhurthamTime]).join(' · '),
    hasReception()
      ? `${wedding.reception.eventName}: ${filled([wedding.reception.dateDisplay, wedding.reception.timeDisplay]).join(' · ')}`
      : '',
    url,
  ]).join('\n')
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}
