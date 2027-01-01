/**
 * Vendor intake for /for-vendors: product submittals, walkthrough
 * requests, and early-stage "put us on your radar" requests.
 *
 * On submit:
 *   1. Stores the submission in Redis (lib/vendor-submissions.ts), where the
 *      private dashboard lists it under "Tools to review"
 *   2. Emails Stephanie a notification with every field
 *   3. Emails the vendor a short confirmation that restates what a
 *      submittal can and cannot change
 *   4. Logs an email_capture event with source vendor_submittal
 *
 * Mirrors the recommendation route: Redis and Resend are each optional,
 * so a missing env var degrades instead of losing the submission.
 */
import { NextRequest, NextResponse } from 'next/server'
import { Redis } from '@upstash/redis'
import { logEvent } from '@/lib/event-log'
import { emailHtml } from '@/lib/email-layout'
import { withUnsubscribeText } from '@/lib/unsubscribe'
import { saveSubmission } from '@/lib/vendor-submissions'
import { VENDOR_ASKS, VENDOR_CATEGORIES } from '@/lib/vendor-options'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const NOTIFY_TO = 'stephdmurray@gmail.com'

const ASKS = new Set<string>(VENDOR_ASKS)
const CATEGORIES = new Set<string>(VENDOR_CATEGORIES)

function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL ?? process.env.REDIS_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.REDIS_TOKEN
  if (!url || !token) return null
  return new Redis({ url, token })
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const name = String(body.name ?? '').trim().slice(0, 120)
    const email = String(body.email ?? '').trim().toLowerCase().slice(0, 200)
    const phone = String(body.phone ?? '').trim().slice(0, 40)
    const product = String(body.product ?? '').trim().slice(0, 120)
    const website = String(body.website ?? '').trim().slice(0, 200)
    const category = String(body.category ?? '').trim()
    const ask = String(body.ask ?? '').trim()
    const note = String(body.note ?? '').trim().slice(0, 2000)

    if (!name || !product || !website) {
      return NextResponse.json({ error: 'Your name, the product and its website are required.' }, { status: 400 })
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'That email does not look right.' }, { status: 400 })
    }
    if (!CATEGORIES.has(category)) {
      return NextResponse.json({ error: 'Pick the category that fits best.' }, { status: 400 })
    }
    if (!ASKS.has(ask)) {
      return NextResponse.json({ error: 'Pick what you would like to do.' }, { status: 400 })
    }

    const submission = { name, email, phone, product, website, category, ask, note, submittedAt: new Date().toISOString() }

    let kept = false
    const redis = getRedis()
    if (redis) {
      // The email to Stephanie still goes out if this fails.
      kept = await saveSubmission(redis, submission)
        .then(() => true)
        .catch(() => {
          console.error('[vendor-submittal] could not save a submission')
          return false
        })
    }

    const resendApiKey = process.env.RESEND_API_KEY
    const fromAddress = process.env.RESEND_FROM_EMAIL
    if (resendApiKey && fromAddress) {
      const rows = [
        ['Name', name],
        ['Email', email],
        ['Phone', phone || '(none given)'],
        ['Product', product],
        ['Website', website],
        ['Category', category],
        ['Wants to', ask],
        ['Note', note || '(none given)'],
      ]
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 12px 6px 0;color:#6B7280;white-space:nowrap;vertical-align:top;">${k}</td><td style="padding:6px 0;">${esc(v)}</td></tr>`,
        )
        .join('')

      const notified = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendApiKey}` },
        body: JSON.stringify({
          from: fromAddress,
          to: [NOTIFY_TO],
          subject: `Vendor: ${product} (${ask.toLowerCase()})`,
          html: `<div style="font-family:sans-serif;font-size:14px;color:#1A1A22;"><p><b>New vendor submission.</b></p><table>${rows}</table></div>`,
        }),
      }).catch(() => undefined)
      kept = kept || Boolean(notified?.ok)
      // Neither saved nor emailed: say so, so the vendor can send it again.
      if (!kept) return NextResponse.json({ error: 'That did not go through. Try again in a minute.' }, { status: 503 })

      const vendorText = [
        `Hi ${name},`,
        '',
        `Thanks for sending ${product}. We read every submission against the same public evidence we use for every tool, and you'll hear back from Stephanie within five business days.`,
        '',
        'Written answers make the review more specific about who your product suits. A live demo makes it the most complete kind of review. Neither one changes a score, a ranking or a recommendation.',
        '',
        'Stephanie Murray',
        'Founder, hiring.productions',
      ].join('\n')
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendApiKey}` },
        body: JSON.stringify({
          from: fromAddress,
          to: [email],
          subject: `We have ${product} on file`,
          text: withUnsubscribeText(vendorText, null),
          html: emailHtml({ subject: `We have ${product} on file`, text: vendorText }, null),
        }),
      }).catch(() => undefined)
    }

    if (!kept) return NextResponse.json({ error: 'That did not go through. Try again in a minute.' }, { status: 503 })

    await logEvent('email_capture', { meta: { source: 'vendor_submittal', product, ask } }).catch(() => undefined)
    await logEvent('vendor_submit', { source: 'for-vendors', meta: { ask } }).catch(() => undefined)

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 })
  }
}
