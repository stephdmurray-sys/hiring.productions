/**
 * Step two of the dashboard sign-in (Dec 28, 2026): the page behind the
 * emailed link posts the link's secret here when Stephanie taps "Open my
 * dashboard". A tap is needed because some mail apps open links on their
 * own to scan them, and that would use up a one-time link.
 */
import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, SESSION_DAYS, clientIp, redeemLink, sessionCookieOptions, underLimit } from '@/lib/admin-auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  if (!(await underLimit(`verify:${clientIp(request.headers)}`, 10, 15 * 60))) {
    return NextResponse.json({ ok: false }, { status: 429 })
  }
  let secret = ''
  try {
    const body = await request.json()
    secret = String(body?.token ?? '')
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  const session = await redeemLink(secret).catch(() => null)
  if (!session) return NextResponse.json({ ok: false }, { status: 400 })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, session, sessionCookieOptions(SESSION_DAYS * 24 * 60 * 60))
  return res
}
