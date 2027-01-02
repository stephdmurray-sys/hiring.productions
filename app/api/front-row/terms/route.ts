/**
 * Someone Stephanie accepted agrees to The Front Row's terms on their own
 * page. Keeps the version, the exact words (as a hash) and the time, added
 * to anything they agreed to before. Then Stephanie gets a note.
 */
import { NextRequest, NextResponse } from 'next/server'
import { getLeader, holdSend, releaseSend, updateLeader } from '@/lib/front-row'
import { TRY_AGAIN, tellStephanie } from '@/lib/front-row-intake'
import { MEMBER_COOKIE, memberFrom, newAgreement, stageOf } from '@/lib/front-row-member'
import { TERMS, termsText } from '@/lib/front-row-terms'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const PRIVATE = { headers: { 'Cache-Control': 'private, no-store' } }
const fail = (error: string, status: number) => NextResponse.json({ error }, { status, ...PRIVATE })

export async function POST(request: NextRequest) {
  if (TERMS.draft && process.env.VERCEL_ENV === 'production') return fail('The terms aren’t ready yet. Stephanie will email you when they are.', 503)
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  let held: (() => Promise<unknown>) | undefined
  try {
    const me = await memberFrom(request.cookies.get(MEMBER_COOKIE)?.value)
    if (!me) return fail('signed-out', 401)
    if (me.stage === 'review' || me.stage === 'call') return fail('Refresh this page and try again.', 409)
    // Every box checked, and the words on their screen are the ones in force.
    if (body?.version !== TERMS.version || body?.text !== termsText()) return fail('The terms changed while this page was open. Refresh it and read the new ones.', 409)
    if (body?.confirmed !== TERMS.confirm.length) return fail('Check both boxes to agree.', 400)
    if (me.stage === 'member') return NextResponse.json({ ok: true }, PRIVATE)
    if (!(await holdSend(me.redis, me.leader.id))) return fail(TRY_AGAIN, 409)
    held = () => releaseSend(me.redis, me.leader.id)
    // Read again under the lock, so this never writes over something the dashboard just saved.
    const leader = await getLeader(me.redis, me.leader.id)
    if (!leader || stageOf(leader) !== 'terms') return fail('Refresh this page and try again.', 409)
    await updateLeader(me.redis, leader, { agreements: [...leader.agreements, await newAgreement()] })
    await tellStephanie(`${leader.name} agreed to the terms`, `${leader.name} is now a member of The Front Row.`).catch(() => undefined)
    return NextResponse.json({ ok: true }, PRIVATE)
  } catch {
    console.error('[front-row/terms] could not save an agreement')
    return fail(TRY_AGAIN, 503)
  } finally {
    await held?.().catch(() => undefined)
  }
}
