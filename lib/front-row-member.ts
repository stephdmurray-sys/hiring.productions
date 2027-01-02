/**
 * Each talent leader's own Front Row page, and the emailed link that opens
 * it (Stephanie, Jan 1, 2027: "we need to work through their own sign in").
 * Same pattern as the dashboard sign-in in lib/admin-auth.ts, with its own
 * links, sessions and cookie, so neither one can open the other.
 *
 *   frontrow:link:<hash>     one-time link, 15 minutes, deleted on use
 *   frontrow:session:<hash>  signed-in browser, 30 days
 *
 * Redis keeps only hashes of the secrets. A session holds an email address,
 * and every page load looks that address up again: someone Stephanie has
 * turned down, or whose application is gone, is signed out on the spot.
 *
 * A page only ever gets a MemberView: that one person's own details, never
 * the dashboard record (which has Stephanie's notes and decisions in it).
 */
import type { Redis } from '@upstash/redis'
import { adminRedis, looksLikeSecret, randomSecret, sha256 } from '@/lib/admin-auth'
import { listLeaders } from '@/lib/front-row'
import type { Leader } from '@/lib/front-row-options'
import { TERMS, termsText } from '@/lib/front-row-terms'

export const MEMBER_COOKIE = 'hp_front_row'
export const MEMBER_DAYS = 30
export const MEMBER_LINK_MINUTES = 15

/**
 * review  nothing decided, as far as they've been told
 * call    invited to a call
 * terms   accepted, and the current terms still need their okay
 * member  all done
 */
export type Stage = 'review' | 'call' | 'terms' | 'member'

export interface MemberView {
  name: string
  level: string
  stage: Stage
  callUrl: string
  appliedAt: string
  /** The newest version they agreed to, if any. */
  agreedAt: string
  agreedVersion: string
}

const newest = (l: Leader) => l.agreements[l.agreements.length - 1]

/** What they've been told, never what's only been sorted on the dashboard. Null: no page for them. */
export function stageOf(l: Leader): Stage | null {
  if (l.decision === 'no' && l.sentAt) return null
  if (l.decision === 'yes' && l.sentAt) return l.agreements.some((a) => a.version === TERMS.version) ? 'member' : 'terms'
  return l.callSentAt ? 'call' : 'review'
}

const RANK: Record<Stage, number> = { member: 3, terms: 2, call: 1, review: 0 }

/** Someone can have applied twice. The furthest along wins, then the newest. */
export async function findMember(redis: Redis, email: string): Promise<{ leader: Leader; stage: Stage } | null> {
  const e = email.trim().toLowerCase()
  if (!e) return null
  let best: { leader: Leader; stage: Stage } | null = null
  const mine = (await listLeaders(redis)).filter((l) => l.email === e)
  // A no closes every application they'd sent by then, not only the one she answered.
  const no = mine.reduce((last, l) => (l.decision === 'no' && l.sentAt > last ? l.sentAt : last), '')
  for (const leader of mine) {
    const stage = stageOf(leader)
    if (stage && stage !== 'terms' && stage !== 'member' && leader.submittedAt < no) continue
    if (stage && (!best || RANK[stage] > RANK[best.stage])) best = { leader, stage }
  }
  return best
}

export function toView({ leader, stage }: { leader: Leader; stage: Stage }): MemberView {
  const last = newest(leader)
  return {
    name: leader.name,
    level: leader.level,
    stage,
    callUrl: stage === 'call' ? leader.callUrl : '',
    appliedAt: leader.submittedAt,
    agreedAt: last?.at ?? '',
    agreedVersion: last?.version ?? '',
  }
}

/** Saves a one-time link for this address and returns its secret. */
export async function createMemberLink(email: string): Promise<string | null> {
  const r = adminRedis()
  if (!r) return null
  const secret = randomSecret()
  await r.set(`frontrow:link:${await sha256(secret)}`, email, { ex: MEMBER_LINK_MINUTES * 60 })
  return secret
}

/** Uses up a one-time link. Returns a session secret for the cookie, or null when it's wrong, used, expired or has no page behind it. */
export async function redeemMemberLink(secret: string): Promise<string | null> {
  if (!looksLikeSecret(secret)) return null
  const r = adminRedis()
  if (!r) return null
  const email = await r.getdel<string>(`frontrow:link:${await sha256(secret)}`)
  if (typeof email !== 'string' || !(await findMember(r, email))) return null
  const session = randomSecret()
  await r.set(`frontrow:session:${await sha256(session)}`, email, { ex: MEMBER_DAYS * 24 * 60 * 60 })
  return session
}

/** Who this browser is signed in as. Null when signed out. Throws if the database can't be reached. */
export async function memberFrom(cookie: string | undefined | null): Promise<{ redis: Redis; leader: Leader; stage: Stage } | null> {
  if (!looksLikeSecret(cookie)) return null
  const redis = adminRedis()
  if (!redis) return null
  const email = await redis.get<string>(`frontrow:session:${await sha256(cookie)}`)
  if (typeof email !== 'string') return null
  const found = await findMember(redis, email)
  return found && { redis, ...found }
}

export async function endMemberSession(cookie: string | undefined | null): Promise<void> {
  if (!looksLikeSecret(cookie)) return
  await adminRedis()
    ?.del(`frontrow:session:${await sha256(cookie)}`)
    .catch(() => undefined)
}

/** The record of an agreement: which version, the exact words, and when. */
export const newAgreement = async () => ({ version: TERMS.version, text: await sha256(termsText()), at: new Date().toISOString() })
