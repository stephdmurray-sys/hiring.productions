/**
 * Applications to The Front Row, from /front-row. Saves the application for
 * the dashboard, then emails Stephanie that one came in. The applicant isn't
 * emailed here: they hear from her when she decides and presses Send.
 */
import { NextRequest, NextResponse } from 'next/server'
import { adminRedis } from '@/lib/admin-auth'
import { logEvent } from '@/lib/event-log'
import { saveLeader } from '@/lib/front-row'
import { EMPLOYER_ANSWERS, FRONT_ROW, LEVELS, addTools, isEmail, isLinkedIn, isName, isWebAddress, type LeaderApplication } from '@/lib/front-row-options'
import { TOO_MANY, TRY_AGAIN, tellStephanie, underHourlyLimit } from '@/lib/front-row-intake'

export const runtime = 'nodejs'

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const text = (k: string, max: number) => (typeof body?.[k] === 'string' ? (body[k] as string).trim().slice(0, max) : '')
  const a: LeaderApplication = {
    name: text('name', 60).replace(/\s+/g, ' '),
    email: text('email', 120).toLowerCase(),
    linkedin: text('linkedin', 200),
    portfolio: text('portfolio', 200),
    level: text('level', 60),
    hires: text('hires', 80).replace(/\s+/g, ' '),
    tools: Array.isArray(body?.tools) ? body.tools.filter((t): t is string => typeof t === 'string').reduce<string[]>(addTools, []) : [],
    why: text('why', 1200),
    employer: text('employer', 40),
    vendor: text('vendor', 3) === 'Yes' ? 'Yes' : 'No',
    vendorName: text('vendor', 3) === 'Yes' ? text('vendorName', 120) : '',
    submittedAt: new Date().toISOString(),
  }
  const ok =
    isName(a.name) &&
    isEmail(a.email) &&
    isLinkedIn(a.linkedin) &&
    (!a.portfolio || isWebAddress(a.portfolio)) &&
    (LEVELS as readonly string[]).includes(a.level) &&
    a.hires.length >= 3 &&
    a.tools.length > 0 &&
    a.why.length >= 20 &&
    EMPLOYER_ANSWERS.some((e) => e.value === a.employer) &&
    ['Yes', 'No'].includes(text('vendor', 3))
  if (!ok) return fail('Something on the form is missing. Check it and send it again.', 400)

  try {
    const redis = adminRedis()
    if (!redis) return fail(TRY_AGAIN, 503)
    if (!(await underHourlyLimit('apply', request.headers))) return fail(TOO_MANY, 429)
    await saveLeader(redis, a)
  } catch {
    console.error('[front-row] could not save an application')
    return fail(TRY_AGAIN, 503)
  }
  await tellStephanie(`${a.name} applied to ${FRONT_ROW}`, `${a.level}. Tools: ${a.tools.slice(0, 8).join(', ')}${a.tools.length > 8 ? ` and ${a.tools.length - 8} more` : ''}.`)
  await logEvent('email_capture', { meta: { source: 'front_row_apply' } }).catch(() => undefined)
  return NextResponse.json({ ok: true })
}
