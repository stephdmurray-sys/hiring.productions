/** Comments visitors left, for the signed-in dashboard only. GET lists them, DELETE clears one. 401 for anyone else. */
import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, adminRedis, isValidSession } from '@/lib/admin-auth'
import { listComments, removeComment } from '@/lib/page-comments'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PRIVATE = { headers: { 'Cache-Control': 'private, no-store' } }
const fail = (error: string, status: number) => NextResponse.json({ error }, { status, ...PRIVATE })

export async function GET(request: NextRequest) {
  if (!(await isValidSession(request.cookies.get(SESSION_COOKIE)?.value))) return new NextResponse(null, { status: 401 })
  const redis = adminRedis()
  if (!redis) return fail('not-connected', 503)
  try {
    return NextResponse.json({ comments: await listComments(redis) }, PRIVATE)
  } catch {
    console.error('[admin/comments] could not read the list')
    return fail('read-failed', 500)
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isValidSession(request.cookies.get(SESSION_COOKIE)?.value))) return new NextResponse(null, { status: 401 })
  const redis = adminRedis()
  if (!redis) return fail('not-connected', 503)
  const id = request.nextUrl.searchParams.get('id') ?? ''
  if (!/^[a-f0-9-]{36}$/.test(id)) return fail('bad-id', 400)
  try {
    await removeComment(redis, id)
    return NextResponse.json({ ok: true }, PRIVATE)
  } catch {
    console.error('[admin/comments] could not clear a comment')
    return fail('save-failed', 500)
  }
}
