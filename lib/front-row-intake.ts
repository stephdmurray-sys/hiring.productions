/** What both Front Row forms do on the server: a limit per visitor, and a note to Stephanie. */
import { clientIp, sha256, underLimit } from '@/lib/admin-auth'
import { emailHtml } from '@/lib/email-layout'

const NOTIFY_TO = 'stephdmurray@gmail.com'

export const TRY_AGAIN = 'That didn’t go through. Try again in a few minutes.'

export const TOO_MANY = 'That didn’t go through. Wait an hour and try again, or email hello@hiring.productions.'

/** Ten an hour from one connection, counted for each form on its own. */
export async function underHourlyLimit(form: 'apply' | 'company', headers: Headers): Promise<boolean> {
  return underLimit(`front-row:${form}:${(await sha256(clientIp(headers))).slice(0, 24)}`, 10, 60 * 60)
}

/** Tells Stephanie something came in. The entry is already saved, so a failed email loses nothing. */
export async function tellStephanie(subject: string, text: string): Promise<void> {
  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  if (!key || !from) return
  const body = `${text}\n\nOpen your dashboard: https://hiring.productions/admin#front-row`
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: [NOTIFY_TO], subject, text: body, html: emailHtml({ subject, text: body }, null, { signOff: false, footer: false }) }),
  }).catch(() => undefined)
  if (!res?.ok) console.error('[front-row] could not email the notice')
}
