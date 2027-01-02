/**
 * Tools companies submit to The Front Row, from /front-row/companies. Saves
 * the tool for the dashboard, then emails Stephanie that one came in. Apart
 * from /for-vendors, which is for a free listing.
 */
import { NextRequest, NextResponse } from 'next/server'
import { adminRedis } from '@/lib/admin-auth'
import { logEvent } from '@/lib/event-log'
import { saveCompany } from '@/lib/front-row'
import { FRONT_ROW, MAX_TRIES, MAX_TRY_LENGTH, QUESTIONS, isEmail, isName, isQuestion, isWebAddress, type CompanySubmission } from '@/lib/front-row-options'
import { TOO_MANY, TRY_AGAIN, tellStephanie, underHourlyLimit } from '@/lib/front-row-intake'

export const runtime = 'nodejs'

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const text = (k: string, max: number) => (typeof body?.[k] === 'string' ? (body[k] as string).trim().slice(0, max) : '')
  const c: CompanySubmission = {
    name: text('name', 60).replace(/\s+/g, ' '),
    email: text('email', 120).toLowerCase(),
    phone: text('phone', 40),
    tool: text('tool', 60).replace(/\s+/g, ' '),
    website: text('website', 200),
    does: text('does', 600),
    questions: Array.isArray(body?.questions) ? body.questions.slice(0, QUESTIONS.length).map((q) => (typeof q === 'string' ? q.trim().replace(/\s+/g, ' ') : '')) : [],
    tries: Array.isArray(body?.tries)
      ? body.tries.slice(0, MAX_TRIES).flatMap((t) => (typeof t === 'string' && t.trim() ? [t.trim().replace(/\s+/g, ' ').slice(0, MAX_TRY_LENGTH)] : []))
      : [],
    recording: body?.recording === true,
    submittedAt: new Date().toISOString(),
  }
  const ok =
    isName(c.name) && isEmail(c.email) && c.tool && isWebAddress(c.website) && c.does.length >= 10 && c.questions.length === QUESTIONS.length && c.questions.every(isQuestion)
  if (!ok) return fail('Something on the form is missing. Check it and send it again.', 400)

  try {
    const redis = adminRedis()
    if (!redis) return fail(TRY_AGAIN, 503)
    if (!(await underHourlyLimit('company', request.headers))) return fail(TOO_MANY, 429)
    await saveCompany(redis, c)
  } catch {
    console.error('[front-row] could not save a company')
    return fail(TRY_AGAIN, 503)
  }
  await tellStephanie(`${c.tool} wants in on ${FRONT_ROW}`, `${c.name} sent it in, with 10 questions for you to okay${c.recording ? ', and wants the recordings' : ''}.`)
  await logEvent('email_capture', { meta: { source: 'front_row_company' } }).catch(() => undefined)
  return NextResponse.json({ ok: true })
}
