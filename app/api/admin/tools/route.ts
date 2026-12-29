/**
 * Tools to review, for the signed-in dashboard only (Dec 28, 2026).
 *
 *   GET    every tool sent in
 *   POST   add a tool by hand (nobody is emailed)
 *   PATCH  change a tool's status or notes
 *
 * 401 with no body for anyone else. Nothing here logs what vendors wrote.
 */
import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, adminRedis, isValidSession } from '@/lib/admin-auth'
import { isStatus } from '@/lib/tool-status'
import { listSubmissions, saveSubmission, updateSubmission } from '@/lib/vendor-submissions'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PRIVATE = { headers: { 'Cache-Control': 'private, no-store' } }

async function signedIn(request: NextRequest): Promise<boolean> {
  return isValidSession(request.cookies.get(SESSION_COOKIE)?.value)
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status, ...PRIVATE })

export async function GET(request: NextRequest) {
  if (!(await signedIn(request))) return new NextResponse(null, { status: 401 })
  const redis = adminRedis()
  if (!redis) return fail('not-connected', 503)
  try {
    return NextResponse.json({ tools: await listSubmissions(redis) }, PRIVATE)
  } catch {
    console.error('[admin/tools] could not read the list')
    return fail('read-failed', 500)
  }
}

export async function POST(request: NextRequest) {
  if (!(await signedIn(request))) return new NextResponse(null, { status: 401 })
  const redis = adminRedis()
  if (!redis) return fail('not-connected', 503)
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const text = (k: string, max: number) => String(body?.[k] ?? '').trim().slice(0, max)
  const product = text('product', 120)
  const website = text('website', 200)
  if (!product || !website) return fail('Add the tool’s name and its website.', 400)
  const day = text('date', 10)
  const sent = /^\d{4}-\d{2}-\d{2}$/.test(day) ? new Date(`${day}T20:00:00Z`) : new Date()
  const status = body?.status
  try {
    await saveSubmission(
      redis,
      {
        name: text('name', 120),
        email: text('email', 200).toLowerCase(),
        product,
        website,
        category: text('category', 80),
        ask: text('ask', 80),
        note: text('note', 2000),
        submittedAt: (Number.isNaN(sent.getTime()) ? new Date() : sent).toISOString(),
      },
      { status: isStatus(status) ? status : 'new', notes: text('notes', 2000) || undefined },
    )
    return NextResponse.json({ ok: true }, PRIVATE)
  } catch {
    console.error('[admin/tools] could not save a tool')
    return fail('save-failed', 500)
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await signedIn(request))) return new NextResponse(null, { status: 401 })
  const redis = adminRedis()
  if (!redis) return fail('not-connected', 503)
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const id = String(body?.id ?? '')
  if (!/^[a-f0-9]{24}$/.test(id)) return fail('bad-id', 400)
  const status = body?.status
  const notes = body?.notes
  const change = {
    ...(isStatus(status) ? { status } : {}),
    ...(typeof notes === 'string' ? { notes: notes.trim().slice(0, 2000) } : {}),
  }
  if (Object.keys(change).length === 0) return fail('nothing-to-change', 400)
  try {
    const found = await updateSubmission(redis, id, change)
    return found ? NextResponse.json({ ok: true }, PRIVATE) : fail('not-found', 404)
  } catch {
    console.error('[admin/tools] could not save a change')
    return fail('save-failed', 500)
  }
}
