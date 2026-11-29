import { createHash } from 'crypto'

/**
 * The monthly email ("The Call Sheet"). One list, two sides: people looking
 * for work and people hiring. Every signup says which side it came from, so
 * each issue's "If you're looking" and "If you're hiring" parts reach the
 * right person.
 *
 * Signups still go through /api/lead (GROWTH.md). Mailchimp is an extra copy
 * for sending the monthly issue, and it stays off until both
 * MAILCHIMP_API_KEY and MAILCHIMP_AUDIENCE_ID are set in Vercel. Until then
 * nothing here calls Mailchimp and Resend keeps working exactly as before.
 */

export const NEWSLETTER_NAME = 'The Call Sheet'

/** Sources whose whole point is the monthly email. */
const NEWSLETTER_SOURCES = new Set(['evidence_report', 'recommender', 'resume_guide', 'newsletter', 'newsletter_page'])

export type Side = 'candidate' | 'hiring' | ''

export function isNewsletterSource(source: string): boolean {
  return NEWSLETTER_SOURCES.has(source)
}

/** True when this signup asked for the monthly email (a newsletter form, or the ticked box on a tool form). */
export function wantsNewsletter(source: string, extras?: Record<string, string>): boolean {
  return isNewsletterSource(source) || extras?.monthly === 'yes'
}

export function toSide(v: unknown): Side {
  return v === 'candidate' || v === 'hiring' ? v : ''
}

/** Welcome for a monthly email signup, written for the side they picked. */
export function newsletterWelcome(side: Side): { subject: string; text: string } {
  const intro = [
    `Thanks for signing up for ${NEWSLETTER_NAME}.`,
    '',
    'It comes once a month, after I check every rating, list and price again. It is a five minute read:',
    '',
    '1. What changed in the tools this month: rankings that moved, prices that went up, new tools worth watching.',
  ]
  const looking = '2. If you are looking: one thing to try this week that helps you stand out.'
  const hiring = '2. If you are hiring: one thing to try in your next interview loop.'
  const both = [
    '2. If you are looking: one thing to try this week that helps you stand out.',
    '3. If you are hiring: one thing to try in your next interview loop.',
  ]
  const ask = [
    '',
    'You can reply to any issue with a question. When the answer helps other people, I answer it in the next one, without your name.',
    '',
  ]
  const start =
    side === 'candidate'
      ? [
          'While you wait, start here. Most people never use the Alumni tab on LinkedIn, and it is the fastest way to find someone who will answer you:',
          'https://hiring.productions/guides/linkedin-alumni-tool',
        ]
      : side === 'hiring'
        ? [
            'While you wait, start here. Pick the skills that matter, and you get the same questions and rating scale for every candidate, as a PDF and an Excel sheet:',
            'https://hiring.productions/interview-scorecard',
          ]
        : [
            'While you wait, start here:',
            'Looking for work: https://hiring.productions/guides/linkedin-alumni-tool',
            'Hiring: https://hiring.productions/interview-scorecard',
          ]
  const lines = [
    ...intro,
    ...(side === 'candidate' ? [looking, '3. One question from a reader, answered.'] : side === 'hiring' ? [hiring, '3. One question from a reader, answered.'] : both),
    ...ask,
    ...start,
    '',
    'Stephanie',
    'hiring.productions',
  ]
  return { subject: `You're on the list for ${NEWSLETTER_NAME}`, text: lines.join('\n') }
}

/** One line added to a tool's own email when the visitor also ticked the monthly box. */
export const MONTHLY_ALSO_LINE = `You also asked for ${NEWSLETTER_NAME}, the monthly email. The next one lands in your inbox the first week of the month.`

/**
 * Copy a monthly email signup into Mailchimp, tagged so it never mixes with
 * any other list in the account. Off unless both env vars are set.
 */
export async function syncToMailchimp(input: { email: string; side: Side; source: string }): Promise<void> {
  const apiKey = process.env.MAILCHIMP_API_KEY
  const listId = process.env.MAILCHIMP_AUDIENCE_ID
  if (!apiKey || !listId) return
  const dc = apiKey.split('-')[1]
  if (!dc || !/^[a-z0-9]+$/.test(dc)) return
  const base = `https://${dc}.api.mailchimp.com/3.0/lists/${encodeURIComponent(listId)}/members/${createHash('md5')
    .update(input.email.toLowerCase())
    .digest('hex')}`
  const auth = `Basic ${Buffer.from(`hp:${apiKey}`).toString('base64')}`
  try {
    // status_if_new only applies to new contacts, so anyone who unsubscribed stays unsubscribed.
    const res = await fetch(base, {
      method: 'PUT',
      headers: { Authorization: auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email_address: input.email, status_if_new: 'subscribed' }),
    })
    if (!res.ok) {
      console.error('[newsletter] mailchimp member failed', res.status)
      return
    }
    const tags = [{ name: 'hiring.productions', status: 'active' }]
    if (input.side === 'candidate') tags.push({ name: 'side: looking', status: 'active' })
    if (input.side === 'hiring') tags.push({ name: 'side: hiring', status: 'active' })
    tags.push({ name: `from: ${input.source.slice(0, 40)}`, status: 'active' })
    await fetch(`${base}/tags`, {
      method: 'POST',
      headers: { Authorization: auth, 'Content-Type': 'application/json' },
      body: JSON.stringify({ tags }),
    })
  } catch (err) {
    console.error('[newsletter] mailchimp error', err)
  }
}

/** Mirror an unsubscribe from the site's own link into Mailchimp. Off unless both env vars are set. */
export async function unsubscribeInMailchimp(email: string): Promise<void> {
  const apiKey = process.env.MAILCHIMP_API_KEY
  const listId = process.env.MAILCHIMP_AUDIENCE_ID
  if (!apiKey || !listId) return
  const dc = apiKey.split('-')[1]
  if (!dc || !/^[a-z0-9]+$/.test(dc)) return
  const url = `https://${dc}.api.mailchimp.com/3.0/lists/${encodeURIComponent(listId)}/members/${createHash('md5')
    .update(email.toLowerCase())
    .digest('hex')}`
  try {
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { Authorization: `Basic ${Buffer.from(`hp:${apiKey}`).toString('base64')}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'unsubscribed' }),
    })
    // 404 means they were never copied to Mailchimp, which is fine.
    if (!res.ok && res.status !== 404) console.error('[newsletter] mailchimp unsubscribe failed', res.status)
  } catch (err) {
    console.error('[newsletter] mailchimp unsubscribe error', err)
  }
}
