import { NextRequest, NextResponse } from 'next/server'
import { sessionCookieOptions } from '@/lib/admin-auth'
import { MEMBER_COOKIE, endMemberSession } from '@/lib/front-row-member'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/** Signs this browser out of someone's Front Row page. */
export async function POST(request: NextRequest) {
  await endMemberSession(request.cookies.get(MEMBER_COOKIE)?.value)
  const res = NextResponse.json({ ok: true })
  res.cookies.set(MEMBER_COOKIE, '', sessionCookieOptions(0))
  return res
}
