/**
 * One-click unsubscribe (Nov 29, 2026). Every email to a visitor promises
 * "Unsubscribe in one click", so every email now carries a signed link and
 * the List-Unsubscribe headers Gmail and Yahoo look for. The link is signed
 * so nobody can unsubscribe someone else by guessing an address.
 */

const SITE = 'https://hiring.productions'

function secret(): string {
  return process.env.HP_COOKIE_SECRET || process.env.RESEND_API_KEY || ''
}

function toBase64Url(bytes: Uint8Array): string {
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(s: string): string {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)
  const bin = atob(b64)
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))
}

async function sign(email: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`unsub:${email}`))
  return toBase64Url(new Uint8Array(sig)).slice(0, 32)
}

/** The signed link for one address, or null when no signing secret is set. */
export async function unsubscribeUrl(email: string): Promise<string | null> {
  const e = email.trim().toLowerCase()
  if (!e || !secret()) return null
  const t = await sign(e)
  return `${SITE}/api/unsubscribe?e=${toBase64Url(new TextEncoder().encode(e))}&t=${t}`
}

/** The address a link belongs to, or null when the link was not signed by us. */
export async function verifyUnsubscribe(e: string | null, t: string | null): Promise<string | null> {
  if (!e || !t || !secret()) return null
  let email: string
  try {
    email = fromBase64Url(e).trim().toLowerCase()
  } catch {
    return null
  }
  if (!email.includes('@')) return null
  const expected = await sign(email)
  if (expected.length !== t.length) return null
  let diff = 0
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ t.charCodeAt(i)
  return diff === 0 ? email : null
}

/** Headers that give Gmail and Yahoo their own unsubscribe button (RFC 8058). */
export function unsubscribeHeaders(url: string | null): Record<string, string> {
  if (!url) return {}
  return { 'List-Unsubscribe': `<${url}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' }
}

/** The business mailing address every marketing email carries (Stephanie's choice for email footers, never her home). */
export const MAILING_ADDRESS = 'hiring.productions, PO Box 3211, Silverdale, WA 98383'

/** Puts the real link where the email says "Unsubscribe in one click", or adds it at the end, then the mailing address. */
export function withUnsubscribeText(text: string, url: string | null): string {
  let out = text
  if (url) {
    const line = `Unsubscribe in one click: ${url}`
    out = out.includes('Unsubscribe in one click.') ? out.replace('Unsubscribe in one click.', line) : `${out}\n\n${line}`
  }
  return `${out}\n\n${MAILING_ADDRESS}`
}

/** The same link for HTML emails. */
export function withUnsubscribeHtml(html: string, url: string | null): string {
  const addr = `<p style="font-size:12px;color:#6B7280;">${MAILING_ADDRESS}</p>`
  const p = (url ? `<p style="font-size:12px;color:#6B7280;"><a href="${url}" style="color:#6B7280;">Unsubscribe in one click</a></p>` : '') + addr
  return html.endsWith('</div>') ? `${html.slice(0, -6)}${p}</div>` : `${html}${p}`
}
