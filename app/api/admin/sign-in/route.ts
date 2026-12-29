/**
 * Step one of the dashboard sign-in: email a one-time link (Dec 28, 2026).
 *
 * Always answers the same way, whatever address was typed, and sends the
 * mail after the answer goes out, so the page never shows which address is
 * allowed. Limits: 5 asks per IP and 5 links per address per 15 minutes,
 * 20 links an hour in all.
 */
import { NextRequest, NextResponse, after } from 'next/server'
import { LINK_MINUTES, clientIp, createLink, isAllowedEmail, sha256, underLimit } from '@/lib/admin-auth'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const SAME_ANSWER = { ok: true }

/** Where the link points: the live site in production, this deployment on a preview. */
function siteOrigin(request: NextRequest): string {
  if (process.env.VERCEL_ENV === 'production') return process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hiring.productions'
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return request.nextUrl.origin
}

export async function POST(request: NextRequest) {
  // A preview has no email key, so saying "check your email" there would be wrong.
  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) {
    const error =
      process.env.VERCEL_ENV === 'production'
        ? "Sign-in emails can't go out right now."
        : "This is a preview, and it can't send email. Sign in at hiring.productions/admin instead."
    return NextResponse.json({ ok: false, error }, { status: 503 })
  }

  let email = ''
  try {
    const body = await request.json()
    email = String(body?.email ?? '').trim().toLowerCase().slice(0, 200)
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'Type your full email address.' }, { status: 400 })
  }

  if (!(await underLimit(`ip:${clientIp(request.headers)}`, 5, 15 * 60))) {
    return NextResponse.json({ ok: false, error: 'Too many tries. Wait 15 minutes and try again.' }, { status: 429 })
  }

  if (isAllowedEmail(email)) {
    const origin = siteOrigin(request)
    after(async () => {
      try {
        if (!(await underLimit(`email:${await sha256(email)}`, 5, 15 * 60))) return
        if (!(await underLimit('all', 20, 60 * 60))) return
        const secret = await createLink(email)
        if (!secret) return
        await sendLink(email, `${origin}/admin/sign-in/open#${secret}`)
      } catch (err) {
        console.error('[admin/sign-in] could not send the link', err)
      }
    })
  }

  return NextResponse.json(SAME_ANSWER)
}

async function sendLink(to: string, link: string) {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!apiKey || !from) {
    console.error('[admin/sign-in] RESEND_API_KEY or RESEND_FROM_EMAIL missing')
    return
  }
  const text = [
    'Here is your link to the hiring.productions dashboard.',
    '',
    link,
    '',
    `It works once and stops working in ${LINK_MINUTES} minutes. Open it in the browser you want to stay signed in on.`,
    '',
    "If you didn't ask for this, ignore it. Nobody gets in without the link.",
  ].join('\n')
  const html = `<!DOCTYPE html><html><body style="margin:0;padding:32px 16px;background:#FAF8F3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;color:#1A1A22;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td align="center">
<table role="presentation" width="480" cellspacing="0" cellpadding="0" border="0" style="max-width:480px;background:#FFFFFF;border:1px solid #ECECF2;border-radius:16px;"><tr><td style="padding:32px 28px;">
<p style="margin:0 0 8px;font-size:13px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#5A4FE0;">hiring.productions</p>
<h1 style="margin:0 0 12px;font-size:22px;line-height:1.25;color:#1A1A22;">Your dashboard sign-in link</h1>
<p style="margin:0 0 24px;font-size:15px;line-height:1.55;color:#4A4A5E;">Tap the button to open your dashboard. It works once and stops working in ${LINK_MINUTES} minutes.</p>
<a href="${link}" style="display:inline-block;padding:14px 26px;border-radius:10px;background:#6C47FF;color:#FFFFFF;font-size:15px;font-weight:800;text-decoration:none;">Open my dashboard</a>
<p style="margin:24px 0 0;font-size:13px;line-height:1.5;color:#6B6A80;">If you didn't ask for this, ignore it. Nobody gets in without the link.</p>
</td></tr></table></td></tr></table></body></html>`
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to,
      subject: 'Your hiring.productions dashboard link',
      text,
      html,
      tags: [{ name: 'category', value: 'admin-sign-in' }],
    }),
  })
  if (!res.ok) console.error('[admin/sign-in] Resend error', res.status, await res.text().catch(() => ''))
}
