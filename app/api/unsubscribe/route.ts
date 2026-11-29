/**
 * One-click unsubscribe (Nov 29, 2026). The link in every email lands here.
 *
 *   GET  from the link in the email: unsubscribes, then shows /unsubscribed.
 *   POST from the Gmail or Yahoo unsubscribe button (RFC 8058): unsubscribes
 *        and answers 200 with no page.
 *
 * Unsubscribing marks the contact unsubscribed in the Resend audience (so
 * the monthly email skips them), in Mailchimp when it is set up, and
 * records it in Redis.
 */
import { NextRequest, NextResponse } from 'next/server'
import { Redis } from '@upstash/redis'
import { hash } from '@/lib/usage'
import { verifyUnsubscribe } from '@/lib/unsubscribe'
import { unsubscribeInMailchimp } from '@/lib/newsletter'

export const runtime = 'nodejs'

function getRedis(): Redis | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL ?? process.env.REDIS_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.REDIS_TOKEN
  if (!url || !token) return null
  return new Redis({ url, token })
}

async function unsubscribe(email: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY
  const audienceId = process.env.RESEND_AUDIENCE_ID
  if (apiKey && audienceId) {
    const res = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts/${encodeURIComponent(email)}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ unsubscribed: true }),
    }).catch((err) => {
      console.error('[api/unsubscribe] resend error', err)
      return null
    })
    if (res && !res.ok) console.error('[api/unsubscribe] resend update failed', res.status, await res.text().catch(() => ''))
  }
  await unsubscribeInMailchimp(email)
  const r = getRedis()
  if (r) await r.set(`unsub:${await hash(email)}`, String(Date.now())).catch(() => undefined)
}

export async function GET(request: NextRequest) {
  const p = request.nextUrl.searchParams
  const email = await verifyUnsubscribe(p.get('e'), p.get('t'))
  const to = new URL('/unsubscribed', request.nextUrl.origin)
  if (!email) {
    to.searchParams.set('status', 'invalid')
    return NextResponse.redirect(to, 303)
  }
  await unsubscribe(email)
  return NextResponse.redirect(to, 303)
}

export async function POST(request: NextRequest) {
  const p = request.nextUrl.searchParams
  const email = await verifyUnsubscribe(p.get('e'), p.get('t'))
  if (!email) return NextResponse.json({ error: 'invalid-link' }, { status: 400 })
  await unsubscribe(email)
  return NextResponse.json({ ok: true })
}
