/**
 * Front Row sign-in, step one: email a one-time link to someone who applied.
 *
 * Always answers the same way and looks nobody up until the answer has gone
 * out, so this form never shows who applied, who got in or who was turned
 * down. Limits: 5 asks per connection and 5 links per address per 15
 * minutes, 60 links an hour in all.
 */
import { NextRequest, NextResponse, after } from 'next/server'
import { adminRedis, clientIp, sha256, underLimit } from '@/lib/admin-auth'
import { frontRowSender, signInEmail } from '@/lib/front-row-email'
import { createMemberLink, findMember } from '@/lib/front-row-member'
import { FRONT_ROW, SIGN_IN_PATH, isEmail } from '@/lib/front-row-options'
import { siteOrigin } from '@/lib/site-origin'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const fail = (error: string, status: number) => NextResponse.json({ error }, { status })

export async function POST(request: NextRequest) {
  // A preview never looks anyone up or emails them, whatever settings it was built with.
  if (process.env.VERCEL_ENV === 'preview') return fail('This is a preview, so it can’t send email.', 503)
  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!key || !from) return fail('Sign-in emails can’t go out right now. Try again later.', 503)

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase().slice(0, 120) : ''
  if (!isEmail(email)) return fail('Type your full email address.', 400)
  if (!(await underLimit(`front-row:link-ip:${(await sha256(clientIp(request.headers))).slice(0, 24)}`, 5, 15 * 60))) return fail('That’s a lot of tries. Wait 15 minutes and try again.', 429)

  const origin = siteOrigin(request)
  after(async () => {
    try {
      const redis = adminRedis()
      if (!redis || !(await findMember(redis, email))) return
      if (!(await underLimit(`front-row:link-to:${(await sha256(email)).slice(0, 24)}`, 5, 15 * 60))) return
      if (!(await underLimit('front-row:links', 60, 60 * 60))) return
      const secret = await createMemberLink(email)
      if (!secret) return
      const mail = signInEmail(`${origin}${SIGN_IN_PATH}/open#${secret}`)
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ from: frontRowSender(from), to: [email], subject: mail.subject, text: mail.text, html: mail.html, tags: [{ name: 'category', value: 'front-row-sign-in' }] }),
      })
      if (!res.ok) console.error(`[front-row/sign-in] ${FRONT_ROW} link refused`, res.status)
    } catch {
      console.error('[front-row/sign-in] could not send a link')
    }
  })
  return NextResponse.json({ ok: true })
}
