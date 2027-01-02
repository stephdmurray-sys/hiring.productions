/** "Did something on this page not make sense?" from the bottom of every page. Saved for the dashboard, never logged. */
import { NextRequest, NextResponse } from 'next/server'
import { adminRedis, clientIp, sha256, underLimit } from '@/lib/admin-auth'
import { cleanComment, cleanPage, saveComment } from '@/lib/page-comments'

export const runtime = 'nodejs'

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const text = cleanComment(body?.text)
  const page = cleanPage(body?.page)
  if (text.length < 3 || !page) return fail('Write a few words first.', 400)
  // A hidden box people never see. Only a bot fills it in.
  if (body?.company) return NextResponse.json({ ok: true })
  // Previews share the real database, so a comment typed on one isn't kept.
  if (process.env.VERCEL_ENV !== 'production') return NextResponse.json({ ok: true, kept: false })

  const again = 'That didn’t send. Try again in a few minutes.'
  try {
    const redis = adminRedis()
    if (!redis) return fail(again, 503)
    if (!(await underLimit(`comment:${(await sha256(clientIp(request.headers))).slice(0, 24)}`, 10, 60 * 60))) return fail(again, 429)
    if (!(await saveComment(redis, { page, text, at: new Date().toISOString() }))) return fail(again, 503)
  } catch {
    console.error('[comment] could not save a comment')
    return fail(again, 503)
  }
  return NextResponse.json({ ok: true })
}
