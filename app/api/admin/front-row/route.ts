/**
 * The Front Row, for the signed-in dashboard only.
 *
 *   GET    everyone who applied and every company that sent a tool
 *   PATCH  sort someone: new, call, yes or no. Sends nothing.
 *   POST   email one person the call invite, the yes or the no Stephanie is looking at
 *
 * 401 with no body for anyone else. Nothing here logs who anyone is.
 */
import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, adminRedis, isValidSession } from '@/lib/admin-auth'
import { decideCompany, getLeader, holdSend, keepCallUrl, lastCallUrl, listCompanies, listLeaders, releaseSend, updateLeader } from '@/lib/front-row'
import { frontRowSender, leaderEmail } from '@/lib/front-row-email'
import { bookingLink, isDecision, isLeaderDecision } from '@/lib/front-row-options'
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
    const [leaders, companies, callUrl] = await Promise.all([listLeaders(redis), listCompanies(redis), lastCallUrl(redis)])
    return NextResponse.json({ leaders, companies, callUrl }, PRIVATE)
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
  if (!ID.test(id) || !isLeaderDecision(decision) || (body?.kind === 'company' && !isDecision(decision))) return fail('bad-request', 400)
  let held = false
  try {
    if (body?.kind === 'company' && isDecision(decision)) return (await decideCompany(redis, id, decision)) ? NextResponse.json({ ok: true }, PRIVATE) : fail('not-found', 404)
    held = await holdSend(redis, id)
    if (!held) return fail('sending', 409)
    const leader = await getLeader(redis, id)
    if (!leader) return fail('not-found', 404)
    // Once the email is out, the decision stands.
    if (leader.sentAt) return fail('already-sent', 409)
    // They sent the form again since she opened the page, so she's deciding on words that changed.
    if (body?.submittedAt !== leader.submittedAt) return fail('changed', 409)
    // After a call invite went out, Undo goes back to waiting on the call.
    const next = decision === 'new' && leader.callSentAt ? 'call' : decision
    await updateLeader(redis, leader, { decision: next })
    return NextResponse.json({ ok: true, decision: next }, PRIVATE)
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
  if (!ID.test(id) || !isLeaderDecision(decision) || decision === 'new') return fail('bad-request', 400)
  const call = decision === 'call'
  const callUrl = call ? bookingLink(body?.callUrl) : ''
  if (call && !callUrl) return fail('no-link', 400)
  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!key || !from) return fail('no-email', 503)

  let held = false
  try {
    held = await holdSend(redis, id)
    if (!held) return fail('sending', 409)
    const leader = await getLeader(redis, id)
    if (!leader) return fail('not-found', 404)
    // An invite can go again only with a different booking link, to fix a wrong one.
    if (leader.sentAt || (call && leader.callUrl === callUrl)) return fail('already-sent', 409)
    // Another tab changed the decision: what she's looking at isn't what's saved.
    if (leader.decision !== decision || body?.submittedAt !== leader.submittedAt) return fail('changed', 409)
    const mail = leaderEmail(decision, leader, line, callUrl)
    // Marked as sent first and taken back if the email is refused, so a saving problem can never lead to a second email.
    const sentAt = new Date().toISOString()
    // The line she adds belongs to one email: a call invite's line never carries over to the yes or the no.
    await updateLeader(redis, leader, call ? { line: '', callSentAt: sentAt, callUrl } : { line, sentAt })
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      // The key makes a second try of the same email safe: Resend sends it once.
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, 'Idempotency-Key': `front-row-${id}-${decision}-${await hash(`${line}|${callUrl}`)}` },
      body: JSON.stringify({ from: frontRowSender(from), to: [leader.email], reply_to: REPLY_TO, subject: mail.subject, text: mail.text, html: mail.html }),
      signal: AbortSignal.timeout(20_000),
    }).catch(() => undefined)
    if (!res?.ok) {
      await updateLeader(redis, leader, call ? {} : { line })
      return fail('send-failed', 502)
    }
    if (call) await keepCallUrl(redis, callUrl).catch(() => undefined)
    return NextResponse.json({ ok: true, sentAt }, PRIVATE)
  } catch {
    console.error('[admin/front-row] could not send an email')
    return fail('send-failed', 500)
  } finally {
    if (held) await releaseSend(redis, id).catch(() => undefined)
  }
}
