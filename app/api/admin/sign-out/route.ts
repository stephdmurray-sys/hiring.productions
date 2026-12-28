import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, endSession, sessionCookieOptions } from '@/lib/admin-auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Signs this browser out of the dashboard. */
export async function POST(request: NextRequest) {
  await endSession(request.cookies.get(SESSION_COOKIE)?.value)
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, '', sessionCookieOptions(0))
  return res
}
