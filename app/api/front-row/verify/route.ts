/**
 * Front Row sign-in, step two: the page behind the emailed link sends the
 * link's secret here when the person taps the button. Some mail apps open
 * links on their own to scan them, and that must not use up the link.
 */
import { NextRequest, NextResponse } from 'next/server'
import { clientIp, sessionCookieOptions, sha256, underLimit } from '@/lib/admin-auth'
import { MEMBER_COOKIE, MEMBER_DAYS, redeemMemberLink } from '@/lib/front-row-member'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  if (!(await underLimit(`front-row:verify:${(await sha256(clientIp(request.headers))).slice(0, 24)}`, 10, 15 * 60))) return NextResponse.json({ ok: false }, { status: 429 })
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const session = await redeemMemberLink(String(body?.token ?? '')).catch(() => null)
  if (!session) return NextResponse.json({ ok: false }, { status: 400 })
  const res = NextResponse.json({ ok: true })
  res.cookies.set(MEMBER_COOKIE, session, sessionCookieOptions(MEMBER_DAYS * 24 * 60 * 60))
  return res
}
