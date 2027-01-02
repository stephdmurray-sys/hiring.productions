/**
 * What visitors tell us when something on a page didn't make sense
 * (Jan 2, 2027). We keep what they wrote, which page, and when. Nobody is
 * asked who they are, and an email address or phone number typed anyway is
 * taken out before it's saved.
 *
 * One Redis hash, site:comments. Read it only behind the dashboard sign-in.
 */
import type { Redis } from '@upstash/redis'

const KEY = 'site:comments'
/** More than she could read. New ones are turned away until some are cleared. */
const MOST = 500

export const COMMENT_MAX = 600

export interface PageComment {
  id: string
  page: string
  text: string
  at: string
}

export function cleanComment(raw: unknown): string {
  return String(raw ?? '')
    .trim()
    .slice(0, COMMENT_MAX)
    .replace(/[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>()]+/g, '[email taken out]')
    .replace(/\+?\(?\d[\d\s().-]{8,}\d/g, '[number taken out]')
}

/** The page's address with nothing after the question mark. Null when it isn't one of ours. */
export function cleanPage(raw: unknown): string | null {
  const page = String(raw ?? '').split(/[?#]/)[0]
  return /^\/[a-z0-9/-]{0,119}$/i.test(page) && !page.startsWith('//') ? page : null
}

/** Returns false when the list is full. */
export async function saveComment(redis: Redis, c: Omit<PageComment, 'id'>): Promise<boolean> {
  if ((await redis.hlen(KEY)) >= MOST) return false
  await redis.hset(KEY, { [crypto.randomUUID()]: JSON.stringify(c) })
  return true
}

/** Every comment, newest first. */
export async function listComments(redis: Redis): Promise<PageComment[]> {
  const all = (await redis.hgetall<Record<string, unknown>>(KEY)) ?? {}
  const out: PageComment[] = []
  for (const [id, v] of Object.entries(all)) {
    try {
      const c = (typeof v === 'string' ? JSON.parse(v) : v) as Partial<PageComment> | null
      if (c && typeof c.text === 'string') out.push({ id, page: cleanPage(c.page) ?? '/', text: c.text, at: String(c.at ?? '') })
    } catch {
      // skip a broken row
    }
  }
  return out.sort((a, b) => b.at.localeCompare(a.at))
}

export async function removeComment(redis: Redis, id: string): Promise<boolean> {
  return (await redis.hdel(KEY, id)) > 0
}
