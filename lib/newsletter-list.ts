/**
 * Who asked for the newsletter, worked out from the lead records (Dec 28, 2026).
 *
 * /api/lead keeps one record per person with every form they used. Most forms
 * send something once (a scorecard, a checklist, an answer), and using one is
 * not signing up for the newsletter. This file keeps those people apart:
 *
 *   newsletter    pressed "Send me Good on Paper" (or the old "Send me the monthly email"), or ticked the monthly box
 *   page updates  asked to hear when one page or list changes, nothing else
 *   everyone else counted, never listed
 *
 * Anyone who unsubscribed is counted and never listed. Pure functions with no
 * imports, so they can be run and checked on their own.
 */

/** Forms whose button promises the monthly email. */
const NEWSLETTER_SOURCES: Record<string, string> = {
  good_on_paper: 'Good on Paper sign-up box',
  evidence_report: 'Newsletter sign-up box',
  resume_guide: 'Resume tools guide',
  recommender: 'What should I use page',
  newsletter: 'Old home page box',
  newsletter_page: 'Newsletter page',
}

/** Forms that promise a note when one page or list changes, and only then. */
const UPDATE_SOURCES: Record<string, string> = {
  free_plans: 'Free job search page',
  real_job: 'Is this a real job page',
  on_the_rise: 'On the rise list',
}

export interface LeadRecord {
  email?: unknown
  source?: unknown
  sources?: unknown
  extras?: unknown
  monthly?: unknown
  firstSeen?: unknown
  ts?: unknown
}

export interface ListEntry {
  email: string
  /** The form they signed up on, in plain words. */
  from: string
  /** When we first heard from them, ISO. Empty when the record has no date. */
  date: string
}

export interface NewsletterList {
  newsletter: ListEntry[]
  updates: ListEntry[]
  /** Left an email for something else and never asked for the newsletter. */
  others: number
  unsubscribed: number
}

function sourcesOf(lead: LeadRecord): string[] {
  const list = Array.isArray(lead.sources) ? lead.sources.map(String) : []
  const last = lead.source ? String(lead.source) : ''
  return last && !list.includes(last) ? [...list, last] : list
}

/** The newsletter form this person used, or null when they never asked for it. */
export function newsletterSource(lead: LeadRecord): string | null {
  const extras = (lead.extras && typeof lead.extras === 'object' ? lead.extras : {}) as Record<string, unknown>
  for (const s of sourcesOf(lead)) {
    // "Email me this answer" uses the same source name as the newsletter box
    // on that page. It always sends the answer along, so that person asked
    // for one email. When in doubt, leave them off.
    if (s === 'recommender' && extras.ask) continue
    if (NEWSLETTER_SOURCES[s]) return NEWSLETTER_SOURCES[s]
  }
  if (lead.monthly === true || extras.monthly === 'yes') return 'Ticked the newsletter box'
  return null
}

function updateSource(lead: LeadRecord): string | null {
  for (const s of sourcesOf(lead)) if (UPDATE_SOURCES[s]) return UPDATE_SOURCES[s]
  return null
}

function toMs(v: unknown): number {
  const n = typeof v === 'number' ? v : typeof v === 'string' ? Number(v) : NaN
  return Number.isFinite(n) && n > 0 ? n : 0
}

/**
 * True when this person is off the list. An unsubscribe wins unless they came
 * back later through a newsletter form.
 */
function isUnsubscribed(lead: LeadRecord, unsubscribedAt: number): boolean {
  if (!unsubscribedAt) return false
  // Only the latest form counts here: extras keep old answers, so an old tick
  // is no proof they signed up again. An answer by email isn't either.
  const latest = String(lead.source ?? '')
  const cameBack = toMs(lead.ts) > unsubscribedAt && latest !== 'recommender' && Boolean(NEWSLETTER_SOURCES[latest])
  return !cameBack
}

/**
 * @param leads each lead record with the time its unsubscribe link was used (0 when never)
 * @param blocked addresses the email service has marked unsubscribed, lower case
 */
export function buildNewsletterList(
  leads: { lead: LeadRecord; unsubscribedAt: number }[],
  blocked: Set<string> = new Set(),
): NewsletterList {
  const out: NewsletterList = { newsletter: [], updates: [], others: 0, unsubscribed: 0 }
  for (const { lead, unsubscribedAt } of leads) {
    const email = String(lead.email ?? '').trim().toLowerCase()
    if (!email.includes('@')) continue
    if (blocked.has(email) || isUnsubscribed(lead, unsubscribedAt)) {
      out.unsubscribed++
      continue
    }
    const ms = toMs(lead.firstSeen) || toMs(lead.ts)
    const date = ms ? new Date(ms).toISOString() : ''
    const news = newsletterSource(lead)
    const update = news ? null : updateSource(lead)
    if (news) out.newsletter.push({ email, from: news, date })
    else if (update) out.updates.push({ email, from: update, date })
    else out.others++
  }
  const newestFirst = (a: ListEntry, b: ListEntry) => b.date.localeCompare(a.date)
  out.newsletter.sort(newestFirst)
  out.updates.sort(newestFirst)
  return out
}

/** A spreadsheet file of the list. A leading =, +, - or @ can't run as a formula. */
export function toCsv(rows: ListEntry[]): string {
  const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`
  return [['Email', 'Signed up from', 'Date'], ...rows.map((r) => [r.email, r.from, r.date ? new Date(r.date).toLocaleDateString('en-CA') : ''])]
    .map((r) => r.map(cell).join(','))
    .join('\r\n')
}
