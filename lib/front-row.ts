/**
 * Where The Front Row's applications and company submissions are kept: two
 * Redis hashes, frontrow:leaders and frontrow:companies, a field per entry.
 * Same pattern as lib/vendor-submissions.ts.
 *
 * These records hold people's names, addresses and what they said about
 * their employers. Read them only behind the dashboard sign-in, and never
 * write one to a log or to this repository, which is public.
 */
import type { Redis } from '@upstash/redis'
import { bookingLink, isDecision, isLeaderDecision, type Agreement, type Company, type CompanySubmission, type Decision, type Leader, type LeaderApplication } from '@/lib/front-row-options'
import { hash } from '@/lib/usage'

const LEADERS = 'frontrow:leaders'
const COMPANIES = 'frontrow:companies'

const str = (v: unknown) => (typeof v === 'string' ? v : '')

function parse(v: unknown): Record<string, unknown> | null {
  try {
    const o = typeof v === 'string' ? JSON.parse(v) : v
    return o && typeof o === 'object' && !Array.isArray(o) ? (o as Record<string, unknown>) : null
  } catch {
    return null
  }
}

function toAgreements(v: unknown): Agreement[] {
  if (!Array.isArray(v)) return []
  return v.map((x) => ({ version: str(x?.version), text: str(x?.text), at: str(x?.at) })).filter((x) => x.version && x.at)
}

function toLeader(id: string, o: Record<string, unknown>): Leader {
  return {
    id,
    name: str(o.name),
    email: str(o.email),
    linkedin: str(o.linkedin),
    portfolio: str(o.portfolio),
    level: str(o.level),
    hires: str(o.hires),
    tools: Array.isArray(o.tools) ? o.tools.filter((t): t is string => typeof t === 'string') : [],
    why: str(o.why),
    employer: str(o.employer),
    vendor: o.vendor === 'Yes' ? 'Yes' : 'No',
    vendorName: str(o.vendorName),
    submittedAt: str(o.submittedAt),
    decision: isLeaderDecision(o.decision) ? o.decision : 'new',
    line: str(o.line),
    sentAt: str(o.sentAt),
    callSentAt: str(o.callSentAt),
    callUrl: bookingLink(o.callUrl),
    agreements: toAgreements(o.agreements),
  }
}

function toCompany(id: string, o: Record<string, unknown>): Company {
  return {
    id,
    name: str(o.name),
    email: str(o.email),
    phone: str(o.phone),
    tool: str(o.tool),
    website: str(o.website),
    does: str(o.does),
    questions: Array.isArray(o.questions) ? o.questions.map(str).filter(Boolean) : [],
    tries: Array.isArray(o.tries) ? o.tries.map(str).filter(Boolean) : [],
    recording: o.recording === true,
    ask: str(o.ask),
    submittedAt: str(o.submittedAt),
    decision: isDecision(o.decision) ? o.decision : 'new',
  }
}

/**
 * Sending the same form again updates that row, as long as Stephanie hasn't
 * decided on it. After that it becomes a new row, so a second application
 * never wipes out a decision or the record of an email that went out.
 */
async function save(redis: Redis, key: string, who: string, record: LeaderApplication | CompanySubmission): Promise<void> {
  let id = await hash(who)
  const before = parse(await redis.hget(key, id))
  if (before && isLeaderDecision(before.decision) && before.decision !== 'new') id = await hash(`${who}|${record.submittedAt}`)
  await redis.hset(key, { [id]: JSON.stringify({ ...record, decision: 'new' }) })
}

export const saveLeader = (redis: Redis, a: LeaderApplication) => save(redis, LEADERS, `${a.email}|${a.linkedin.toLowerCase()}`, a)
export const saveCompany = (redis: Redis, c: CompanySubmission) => save(redis, COMPANIES, `${c.email}|${c.tool.toLowerCase()}`, c)

async function list<T extends { submittedAt: string }>(redis: Redis, key: string, to: (id: string, o: Record<string, unknown>) => T): Promise<T[]> {
  const all = await redis.hgetall<Record<string, unknown>>(key)
  const out: T[] = []
  for (const [id, v] of Object.entries(all ?? {})) {
    const o = parse(v)
    if (o) out.push(to(id, o))
  }
  return out.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
}

export const listLeaders = (redis: Redis) => list(redis, LEADERS, toLeader)
export const listCompanies = (redis: Redis) => list(redis, COMPANIES, toCompany)

export async function getLeader(redis: Redis, id: string): Promise<Leader | null> {
  const o = parse(await redis.hget(LEADERS, id))
  return o ? toLeader(id, o) : null
}

export async function updateLeader(redis: Redis, leader: Leader, change: Partial<Pick<Leader, 'decision' | 'line' | 'sentAt' | 'callSentAt' | 'callUrl' | 'agreements'>>): Promise<void> {
  const { id, ...record } = { ...leader, ...change }
  await redis.hset(LEADERS, { [id]: JSON.stringify(record) })
}

export async function decideCompany(redis: Redis, id: string, decision: Decision): Promise<boolean> {
  const o = parse(await redis.hget(COMPANIES, id))
  if (!o) return false
  await redis.hset(COMPANIES, { [id]: JSON.stringify({ ...o, decision }) })
  return true
}

/** The booking link she used last, so she pastes it once. */
const CALL_URL = 'frontrow:call-url'
export const lastCallUrl = async (redis: Redis) => bookingLink(await redis.get(CALL_URL))
export const keepCallUrl = (redis: Redis, url: string) => redis.set(CALL_URL, url)

/** One send at a time per person, so two taps or two open tabs never send two emails. */
export async function holdSend(redis: Redis, id: string): Promise<boolean> {
  return (await redis.set(`frontrow:sending:${id}`, '1', { nx: true, ex: 60 })) === 'OK'
}
export const releaseSend = (redis: Redis, id: string) => redis.del(`frontrow:sending:${id}`)
