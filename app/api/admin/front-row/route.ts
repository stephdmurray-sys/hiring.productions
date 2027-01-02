/**
 * The Front Row, for the signed-in dashboard only.
 *
 *   GET    everyone who applied and every company that sent a tool
 *   PATCH  sort someone: new, yes or no. Sends nothing.
 *   POST   email one person the yes or the no Stephanie is looking at
 *
 * 401 with no body for anyone else. Nothing here logs who anyone is.
 */
import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, adminRedis, isValidSession } from '@/lib/admin-auth'
import { decideCompany, getLeader, holdSend, listCompanies, listLeaders, releaseSend, updateLeader } from '@/lib/front-row'
import { decisionEmail, frontRowSender } from '@/lib/front-row-email'
import { isDecision } from '@/lib/front-row-options'
import { hash } from '@/lib/usage'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PRIVATE = { headers: { 'Cache-Control': 'private, no-store' } }
/** Replies to a yes or a no go to the site's own inbox. */
/** Replies go where mail is known to arrive. Change it to hello@ once Stephanie says that one works. */
const REPLY_TO = 'stephanie@hiring.productions'

const fail = (error: string, status: number) => NextResponse.json({ error }, { status, ...PRIVATE })
const ID = /^[a-f0-9]{24}$/

async function open(request: NextRequest) {
  if (!(await isValidSession(request.cookies.get(SESSION_COOKIE)?.value))) return { no: new NextResponse(null, { status: 401 }) }
  const redis = adminRedis()
  return redis ? { redis } : { no: fail('not-connected', 503) }
}

export async function GET(request: NextRequest) {
  const { no, redis } = await open(request)
  if (!redis) return no
  try {
    const [leaders, companies] = await Promise.all([listLeaders(redis), listCompanies(redis)])
    return NextResponse.json({ leaders, companies }, PRIVATE)
  } catch {
    console.error('[admin/front-row] could not read the lists')
    return fail('read-failed', 500)
  }
}

export async function PATCH(request: NextRequest) {
  const { no, redis } = await open(request)
  if (!redis) return no
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const id = String(body?.id ?? '')
  const decision = body?.decision
  if (!ID.test(id) || !isDecision(decision)) return fail('bad-request', 400)
  let held = false
  try {
    if (body?.kind === 'company') return (await decideCompany(redis, id, decision)) ? NextResponse.json({ ok: true }, PRIVATE) : fail('not-found', 404)
    held = await holdSend(redis, id)
    if (!held) return fail('sending', 409)
    const leader = await getLeader(redis, id)
    if (!leader) return fail('not-found', 404)
    // Once the email is out, the decision stands.
    if (leader.sentAt) return fail('already-sent', 409)
    await updateLeader(redis, leader, { decision })
    return NextResponse.json({ ok: true }, PRIVATE)
  } catch {
    console.error('[admin/front-row] could not save a decision')
    return fail('save-failed', 500)
  } finally {
    if (held) await releaseSend(redis, id).catch(() => undefined)
  }
}

export async function POST(request: NextRequest) {
  const { no, redis } = await open(request)
  if (!redis) return no
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const id = String(body?.id ?? '')
  const decision = body?.decision
  const line = String(body?.line ?? '').trim().slice(0, 400)
  if (!ID.test(id) || (decision !== 'yes' && decision !== 'no')) return fail('bad-request', 400)
  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!key || !from) return fail('no-email', 503)

  let held = false
  try {
    held = await holdSend(redis, id)
    if (!held) return fail('sending', 409)
    const leader = await getLeader(redis, id)
    if (!leader) return fail('not-found', 404)
    if (leader.sentAt) return fail('already-sent', 409)
    // Another tab changed the decision: what she's looking at isn't what's saved.
    if (leader.decision !== decision) return fail('changed', 409)
    const mail = decisionEmail(decision, leader, line)
    // Marked as sent first and taken back if the email is refused, so a saving problem can never lead to a second email.
    const sentAt = new Date().toISOString()
    await updateLeader(redis, leader, { line, sentAt })
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      // The key makes a second try of the same email safe: Resend sends it once.
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, 'Idempotency-Key': `front-row-${id}-${decision}-${await hash(line)}` },
      body: JSON.stringify({ from: frontRowSender(from), to: [leader.email], reply_to: REPLY_TO, subject: mail.subject, text: mail.text, html: mail.html }),
    }).catch(() => undefined)
    if (!res?.ok) {
      await updateLeader(redis, leader, { line })
      return fail('send-failed', 502)
    }
    return NextResponse.json({ ok: true, sentAt }, PRIVATE)
  } catch {
    console.error('[admin/front-row] could not send an email')
    return fail('send-failed', 500)
  } finally {
    if (held) await releaseSend(redis, id).catch(() => undefined)
  }
}
