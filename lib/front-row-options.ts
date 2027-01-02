/**
 * The Front Row (Stephanie, Dec 31, 2026): a small group of talent leaders
 * who get paid to demo new hiring tools. They apply at /front-row, companies
 * submit a tool at /front-row/companies, and Stephanie decides on both from
 * her dashboard. Options and types shared by the forms, their API routes and
 * the dashboard.
 *
 * No page prints what a talent leader gets paid (Stephanie, Jan 1, 2027: it could be more for other work later).
 *
 * The promise the pages make: a company that pays for this can't be scored,
 * ranked or recommended on the site during the work or for 12 months after.
 * lib/evidence/REFRESH.md carries it into the monthly check.
 *
 * Don't tell visitors it's new, or what hasn't happened yet (Stephanie, Jan 1, 2027: "Display it to what the
 * offering actually is"). Don't claim members, companies or results that don't exist either.
 */
export const FRONT_ROW = 'The Front Row'

/** What a company pays for five talent leaders and its own 10 questions (Stephanie, Jan 1, 2027: "a flat $999"). What a leader is paid never goes on the site. */
export const FRONT_ROW_PRICE = '$999'

/**
 * Example questions. The company chooses the 10 that every leader answers. They ask about hiring teams in general, because
 * one leader's company not having the problem doesn't mean nobody does (Stephanie, Jan 1, 2027).
 */
export const ASKS = [
  'What was your first impression?',
  'Which hiring teams need this most?',
  'Where did you get stuck?',
  'What did you like most?',
  'What’s missing?',
  'What would it replace?',
  'Why would a hiring team buy it, or not?',
  'What should a tool like this cost?',
  'Who usually has to approve a tool like this?',
  'What would you tell another talent leader about it?',
] as const

export const LEVELS = ['Recruiter or team lead', 'Manager', 'Senior manager', 'Director', 'Senior director', 'Vice president or head of talent'] as const

export const EMPLOYER_ANSWERS = [
  { value: 'Yes', label: 'Yes' },
  { value: 'I work for myself', label: 'I work for myself, or I’m between jobs' },
  { value: 'I need to check', label: 'I need to check' },
  { value: 'No', label: 'No' },
] as const

export const STAGES = ['Still being built', 'Ready, with no customers yet', 'A few customers', 'Lots of customers'] as const

export const MAX_TOOLS = 40
export const MAX_TOOL_LENGTH = 50

/** Shared by the forms and the API, so both agree on what counts as filled in. */
export const isEmail = (s: string) => /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s)
export const isLinkedIn = (s: string) => /^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/in\/[^\s/]+/i.test(s)
export const isWebAddress = (s: string) => /^(https?:\/\/)?[^\s/@]+\.[^\s/@]{2,}(\/\S*)?$/i.test(s)
/** The name goes into the greeting of an email, so it can't hold a link or an address. */
export const isName = (s: string) => s.length > 1 && !/[/@<>]/.test(s)

export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? ''

export function initials(name: string): string {
  const p = name.trim().split(/\s+/).filter(Boolean)
  const first = (w?: string) => (w ? [...w][0] : '')
  return (first(p[0]) + (p.length > 1 ? first(p[p.length - 1]) : '')).toUpperCase()
}

/** One box of typing ("Gem, Metaview") into clean tool names, without repeats or web links. */
export function addTools(current: string[], typed: string): string[] {
  const out = [...current]
  for (const raw of typed.split(/[,;\n]/)) {
    const t = raw.replace(/[a-z]+:\/\//gi, '').trim().replace(/\s+/g, ' ').slice(0, MAX_TOOL_LENGTH)
    if (t && out.length < MAX_TOOLS && !out.some((x) => x.toLowerCase() === t.toLowerCase())) out.push(t)
  }
  return out
}

/** Where a person or a company stands. Setting it sends nothing. */
export type Decision = 'new' | 'yes' | 'no'
export const isDecision = (v: unknown): v is Decision => v === 'new' || v === 'yes' || v === 'no'

export interface LeaderApplication {
  name: string
  email: string
  linkedin: string
  /** A RepVera profile or a portfolio. Optional. */
  portfolio: string
  level: string
  tools: string[]
  why: string
  employer: string
  /** Works for, advises or owns part of a company that sells hiring tools. */
  vendor: 'Yes' | 'No'
  vendorName: string
  submittedAt: string
}

export interface Leader extends LeaderApplication {
  id: string
  decision: Decision
  /** Stephanie's own line, added to the email. */
  line: string
  /** When the yes or no email went out. Empty until she presses Send. */
  sentAt: string
}

export interface CompanySubmission {
  name: string
  email: string
  /** Optional on the form, which says Stephanie may call. */
  phone?: string
  tool: string
  website: string
  does: string
  stage: string
  ask: string
  submittedAt: string
}

export interface Company extends CompanySubmission {
  id: string
  decision: Decision
}
