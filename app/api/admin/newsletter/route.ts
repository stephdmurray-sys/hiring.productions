/**
 * Newsletter sign-ups, for the signed-in dashboard only (Dec 28, 2026).
 *
 * Reads the lead records /api/lead keeps, works out who asked for the
 * newsletter (lib/newsletter-list.ts), and leaves out everyone who
 * unsubscribed, by our own link or in Resend. Read only: it changes nothing
 * and emails nobody. 401 with no body for anyone else, and no address is
 * ever logged.
 */
import { NextRequest, NextResponse } from 'next/server'
import type { Redis } from '@upstash/redis'
import { SESSION_COOKIE, adminRedis, isValidSession } from '@/lib/admin-auth'
import { buildNewsletterList, type LeadRecord } from '@/lib/newsletter-list'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PRIVATE = { headers: { 'Cache-Control': 'private, no-store' } }

async function readLeads(redis: Redis): Promise<{ lead: LeadRecord; unsubscribedAt: number }[]> {
  const keys = new Set<string>()
  let cursor = '0'
  do {
    const [next, found] = await redis.scan(cursor, { match: 'lead:*', count: 1000 })
    for (const k of found) keys.add(k)
    cursor = String(next)
  } while (cursor !== '0')

  const all = [...keys]
  const out: { lead: LeadRecord; unsubscribedAt: number }[] = []
  for (let i = 0; i < all.length; i += 100) {
    const batch = all.slice(i, i + 100)
    const [leads, unsubs] = await Promise.all([
      redis.mget<(LeadRecord | null)[]>(...batch),
      redis.mget<(string | number | null)[]>(...batch.map((k) => k.replace(/^lead:/, 'unsub:'))),
    ])
    leads.forEach((lead, j) => {
      if (lead && typeof lead === 'object') out.push({ lead, unsubscribedAt: Number(unsubs[j] ?? 0) || 0 })
    })
  }
  return out
}

/** Addresses Resend has marked unsubscribed, or null when it couldn't be asked. */
async function resendUnsubscribed(): Promise<Set<string> | null> {
  const apiKey = process.env.RESEND_API_KEY
  const audienceId = process.env.RESEND_AUDIENCE_ID
  if (!apiKey) return null
  // No audience means Resend keeps no list, so there is nothing to check.
  if (!audienceId) return new Set()
  const out = new Set<string>()
  let after = ''
  try {
    for (let page = 0; page < 100; page++) {
      const res = await fetch(
        `https://api.resend.com/audiences/${audienceId}/contacts?limit=100${after ? `&after=${encodeURIComponent(after)}` : ''}`,
        { headers: { Authorization: `Bearer ${apiKey}` }, cache: 'no-store', signal: AbortSignal.timeout(8000) },
      )
      if (!res.ok) {
        console.error('[admin/newsletter] Resend answered', res.status)
        return null
      }
      const json = (await res.json()) as { data?: { id: string; email: string; unsubscribed: boolean }[]; has_more?: boolean }
      const rows = json.data ?? []
      for (const c of rows) if (c.unsubscribed) out.add(String(c.email).trim().toLowerCase())
      const last = rows[rows.length - 1]?.id
      if (!json.has_more || !last || last === after) return out
      after = last
    }
    return null
  } catch {
    console.error('[admin/newsletter] could not reach Resend')
    return null
  }
}

export async function GET(request: NextRequest) {
  if (!(await isValidSession(request.cookies.get(SESSION_COOKIE)?.value))) {
    return new NextResponse(null, { status: 401 })
  }
  const redis = adminRedis()
  if (!redis) return NextResponse.json({ error: 'not-connected' }, { status: 503, ...PRIVATE })
  try {
    const [leads, blocked] = await Promise.all([readLeads(redis), resendUnsubscribed()])
    return NextResponse.json({ ...buildNewsletterList(leads, blocked ?? new Set()), checkedResend: blocked !== null }, PRIVATE)
  } catch {
    console.error('[admin/newsletter] could not read the sign-ups')
    return NextResponse.json({ error: 'read-failed' }, { status: 500, ...PRIVATE })
  }
}
