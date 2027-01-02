/**
 * Email sign-in for Stephanie's private dashboard at /admin (Dec 28, 2026).
 *
 * Replaces the old ADMIN_TOKEN code, which never opened the page for her.
 * Now she types her email, gets a one-time link, taps it, and the dashboard
 * stays open on that browser for 30 days.
 *
 * Who can get in: only the addresses in the ADMIN_EMAILS environment
 * variable (comma separated). No address lives in this repository.
 *
 * Everything is kept in the same Upstash Redis the event log uses. Only
 * SHA-256 hashes of links and sessions are stored, so a copy of Redis can't
 * be used to sign in.
 *
 *   admin:link:<hash>     one-time sign-in link, 15 minutes, deleted on use
 *   admin:session:<hash>  signed-in browser, 30 days
 *   admin:rl:*            request limits
 *
 * Works in both the Edge middleware and Node route handlers (Web Crypto and
 * the fetch-based Upstash client only).
 */
import { Redis } from '@upstash/redis'

export const SESSION_COOKIE = 'hp_admin_session'
export const SESSION_DAYS = 30
export const LINK_MINUTES = 15

let _redis: Redis | null | undefined

export function adminRedis(): Redis | null {
  if (_redis !== undefined) return _redis
  // A preview is open to anyone with its link, so it never touches the real lists, whatever settings it was built with.
  if (process.env.VERCEL_ENV === 'preview') return (_redis = null)
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL ?? process.env.REDIS_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.REDIS_TOKEN
  _redis = url && token ? new Redis({ url, token }) : null
  return _redis
}

/** The addresses allowed in, lower case. Empty means nobody can sign in. */
export function allowedEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter((e) => e.includes('@'))
}

export function isAllowedEmail(email: string): boolean {
  const e = email.trim().toLowerCase()
  return e.length > 0 && allowedEmails().includes(e)
}

/** 32 random bytes as base64url: a link or session secret. */
export function randomSecret(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

/** Only well-formed secrets reach Redis. */
export function looksLikeSecret(value: string | undefined | null): value is string {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{40,60}$/.test(value)
}

/** True when this cookie value is a live session. Never throws. */
export async function isValidSession(cookieValue: string | undefined | null): Promise<boolean> {
  if (!looksLikeSecret(cookieValue)) return false
  const r = adminRedis()
  if (!r) return false
  try {
    const email = await r.get<string>(`admin:session:${await sha256(cookieValue)}`)
    // The address must still be allowed, so removing it from ADMIN_EMAILS signs that browser out.
    return typeof email === 'string' && isAllowedEmail(email)
  } catch {
    return false
  }
}

/**
 * Counts one request against a limit. Returns false once the limit is used up
 * for this window. Fails closed: if Redis is down, nobody gets a link.
 */
export async function underLimit(key: string, max: number, windowSeconds: number): Promise<boolean> {
  const r = adminRedis()
  if (!r) return false
  try {
    const n = await r.incr(`admin:rl:${key}`)
    if (n === 1) await r.expire(`admin:rl:${key}`, windowSeconds)
    return n <= max
  } catch {
    return false
  }
}

/** Saves a one-time link for this address and returns its secret. */
export async function createLink(email: string): Promise<string | null> {
  const r = adminRedis()
  if (!r) return null
  const secret = randomSecret()
  await r.set(`admin:link:${await sha256(secret)}`, email.trim().toLowerCase(), { ex: LINK_MINUTES * 60 })
  return secret
}

/**
 * Uses up a one-time link. Returns a new session secret for the cookie,
 * or null when the link is wrong, used or expired.
 */
export async function redeemLink(linkSecret: string): Promise<string | null> {
  if (!looksLikeSecret(linkSecret)) return null
  const r = adminRedis()
  if (!r) return null
  const email = await r.getdel<string>(`admin:link:${await sha256(linkSecret)}`)
  if (typeof email !== 'string' || !isAllowedEmail(email)) return null
  const session = randomSecret()
  await r.set(`admin:session:${await sha256(session)}`, email, { ex: SESSION_DAYS * 24 * 60 * 60 })
  return session
}

export async function endSession(cookieValue: string | undefined | null): Promise<void> {
  if (!looksLikeSecret(cookieValue)) return
  const r = adminRedis()
  if (!r) return
  try {
    await r.del(`admin:session:${await sha256(cookieValue)}`)
  } catch {
    // the cookie is cleared anyway
  }
}

export function sessionCookieOptions(maxAgeSeconds: number) {
  return {
    httpOnly: true,
    secure: true,
    sameSite: 'lax' as const,
    path: '/',
    maxAge: maxAgeSeconds,
  }
}

/** The visitor's IP as Vercel reports it, for request limits only. */
export function clientIp(headers: Headers): string {
  const fwd = headers.get('x-forwarded-for') ?? ''
  return (fwd.split(',')[0] || headers.get('x-real-ip') || 'unknown').trim().slice(0, 64)
}
