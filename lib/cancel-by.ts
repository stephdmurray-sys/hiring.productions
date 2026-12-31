/**
 * "When do I cancel?" for the tools whose trial rolls into billing every 4
 * weeks (Dec 31, 2026). The page and the email work the dates out the same
 * way: the trial ends on the start day plus its length, and the day to cancel
 * by is the day before, as the pricing-trap pages already advise. Dates are
 * whole days, worked out in UTC so nobody's time zone shifts them.
 */

export interface CancelTool {
  id: string
  name: string
  trialDays: number
  trialPrice: number | null
  renewalPrice: number | null
}

const DAY = 86400000

/** "2026-12-31" to a UTC midnight, or null for anything that isn't a real date. */
export function parseDay(ymd: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd)
  if (!m) return null
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])))
  return d.getUTCMonth() === Number(m[2]) - 1 ? d : null
}

export const longDay = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })
export const longDate = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
export const ymd = (d: Date) => d.toISOString().slice(0, 10)

export function cancelDates(start: Date, trialDays: number): { ends: Date; cancelBy: Date } {
  const ends = new Date(start.getTime() + trialDays * DAY)
  return { ends, cancelBy: new Date(ends.getTime() - DAY) }
}

/** A calendar file with one all-day reminder on the day to cancel by, with an alert that morning. */
export function cancelCalendar(t: CancelTool, cancelBy: Date, link: string): string {
  const day = ymd(cancelBy).replace(/-/g, '')
  const next = ymd(new Date(cancelBy.getTime() + DAY)).replace(/-/g, '')
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//hiring.productions//Cancel by//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:cancel-${t.id}-${day}@hiring.productions`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${day}`,
    `DTEND;VALUE=DATE:${next}`,
    `SUMMARY:Cancel ${t.name} today`,
    `DESCRIPTION:Your ${t.name} trial ends tomorrow and starts billing every 4 weeks. If you don't want the 4-week plan\\, cancel today. ${link}`,
    'BEGIN:VALARM',
    'TRIGGER:PT9H',
    'ACTION:DISPLAY',
    `DESCRIPTION:Cancel ${t.name} today`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}
