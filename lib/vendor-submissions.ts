/**
 * Tools vendors send in through /for-vendors, kept for the "Tools to review"
 * list on Stephanie's private dashboard (Dec 28, 2026).
 *
 * One Redis hash, vendor:submissions, with a field per tool. Before this, the
 * form saved under a key built from an unfinished promise, so every tool
 * landed on the same key and wiped out the one before it. That one leftover
 * record is still read, so nothing sent in before the fix goes missing.
 *
 * These records hold vendors' names and addresses. Read them only behind the
 * dashboard sign-in, and never write one to a log or to this repository,
 * which is public.
 */
import type { Redis } from '@upstash/redis'
import { hash } from '@/lib/usage'
import { isStatus, type ToolStatus } from '@/lib/tool-status'

const KEY = 'vendor:submissions'
/** Where the old code saved every tool. */
const OLD_KEY = 'vendor:[object Promise]'

export interface VendorSubmission {
  name: string
  email: string
  /** Optional on the form since Jan 1, 2027, and it says Stephanie may call. */
  phone?: string
  product: string
  website: string
  category: string
  ask: string
  note: string
  submittedAt: string
}

export interface ToolToReview extends VendorSubmission {
  id: string
  status: ToolStatus
  /** Stephanie's own notes. */
  notes: string
}

type Stored = VendorSubmission & { status?: string; notes?: string }

/** The sender is part of the id, so nobody else can overwrite a vendor's row by naming their tool. */
async function idFor(s: { product: string; website: string; email: string }): Promise<string> {
  return hash(`${s.product}|${s.website}|${s.email}`)
}

function parse(v: unknown): Stored | null {
  try {
    const o = typeof v === 'string' ? JSON.parse(v) : v
    return o && typeof o === 'object' && typeof (o as Stored).product === 'string' ? (o as Stored) : null
  } catch {
    return null
  }
}

function toTool(id: string, s: Stored): ToolToReview {
  const str = (v: unknown) => (typeof v === 'string' ? v : '')
  return {
    id,
    name: str(s.name),
    email: str(s.email),
    phone: str(s.phone),
    product: str(s.product),
    website: str(s.website),
    category: str(s.category),
    ask: str(s.ask),
    note: str(s.note),
    submittedAt: str(s.submittedAt),
    status: isStatus(s.status) ? s.status : 'new',
    notes: str(s.notes),
  }
}

/**
 * Saves a tool. The same tool sent in again by the same person updates its own
 * row and goes back to New, keeping Stephanie's notes.
 */
export async function saveSubmission(redis: Redis, s: VendorSubmission, extra: { status?: ToolStatus; notes?: string } = {}): Promise<string> {
  const id = await idFor(s)
  const before = parse(await redis.hget(KEY, id))
  const record: Stored = { ...s, status: extra.status ?? 'new', notes: extra.notes ?? before?.notes ?? '' }
  await redis.hset(KEY, { [id]: JSON.stringify(record) })
  return id
}

/** Every tool sent in, newest first. */
export async function listSubmissions(redis: Redis): Promise<ToolToReview[]> {
  const [all, old] = await Promise.all([redis.hgetall<Record<string, unknown>>(KEY), redis.get(OLD_KEY)])
  const tools: ToolToReview[] = []
  for (const [id, v] of Object.entries(all ?? {})) {
    const s = parse(v)
    if (s) tools.push(toTool(id, s))
  }
  const leftover = parse(old)
  if (leftover) {
    const id = await idFor(leftover)
    if (!tools.some((t) => t.id === id)) tools.push(toTool(id, leftover))
  }
  return tools.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
}

/** Changes a tool's status or notes. Returns false when there is no such tool. */
export async function updateSubmission(redis: Redis, id: string, change: { status?: ToolStatus; notes?: string }): Promise<boolean> {
  let s = parse(await redis.hget(KEY, id))
  if (!s) {
    const leftover = parse(await redis.get(OLD_KEY))
    if (!leftover || (await idFor(leftover)) !== id) return false
    s = leftover
  }
  await redis.hset(KEY, { [id]: JSON.stringify({ ...s, ...change }) })
  return true
}
