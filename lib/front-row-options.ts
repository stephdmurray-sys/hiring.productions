/**
 * The Front Row (Stephanie, Dec 31, 2026): a small group of talent leaders
 * who get paid to try new hiring tools. They apply at /front-row, companies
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
 * When the first company brings a tool, change the lines that say none has
 * yet: "Where it stands today" on the page, the thank-you page, the home page
 * section (_components/front-row-band.tsx) and the yes email (lib/front-row-email.ts).
 */
/** What a company pays, for five talent leaders and its own 10 questions (Stephanie, Jan 1, 2027: "a flat $999"). What a leader is paid never goes on the site. */
export const FRONT_ROW_PRICE = '$999'
/** The add on: each leader's screen and voice while they use the tool. A suggestion until Stephanie says yes (Jan 1, 2027). */
export const RECORDING_PRICE = '$299'
export const WITH_RECORDING = '$1,298'
export const FRONT_ROW = 'The Front Row'

export const LEVELS = ['Recruiter or team lead', 'Manager', 'Senior manager', 'Director', 'Senior director', 'Vice president or head of talent'] as const

export const EMPLOYER_ANSWERS = [
  { value: 'Yes', label: 'Yes' },
  { value: 'I work for myself', label: 'I work for myself, or I’m between jobs' },
  { value: 'I need to check', label: 'I need to check' },
  { value: 'No', label: 'No' },
] as const

/** What a company's 10 questions start as. It can keep, change or replace every one. */
export const QUESTIONS = [
  'What was your first impression when you opened it?',
  'What would you use it for on your team?',
  'Where did you get stuck?',
  'What did you like most?',
  'What’s missing?',
  'What would it replace that you use today?',
  'Would you buy it? Why or why not?',
  'What would you expect to pay?',
  'Who else at your company would have to say yes?',
  'What would you tell another talent leader about it?',
]
/** What a company can ask leaders to try, after they've looked around on their own. */
export const MAX_TRIES = 3
export const MAX_TRY_LENGTH = 160
export const isQuestion = (v: string) => v.trim().length >= 5 && v.trim().length <= 200

export const MAX_TOOLS = 40
export const MAX_TOOL_LENGTH = 50

/** Shared by the forms and the API, so both agree on what counts as filled in. */
export const isEmail = (s: string) => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(s)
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

/** A talent leader can also be asked to a 15 minute call before Stephanie decides (Jan 1, 2027). */
export type LeaderDecision = Decision | 'call'
export const isLeaderDecision = (v: unknown): v is LeaderDecision => v === 'call' || isDecision(v)

/** Where a yes email and the pages send someone who already applied. */
export const SIGN_IN_PATH = '/front-row/sign-in'
export const MY_PAGE_PATH = '/front-row/my-page'
export const TERMS_PATH = '/front-row/terms'

/** Stephanie's booking link, as she pastes it: a full https address, or nothing. */
export function bookingLink(v: unknown): string {
  try {
    const url = new URL(typeof v === 'string' ? v.trim() : '')
    return url.protocol === 'https:' && url.hostname.includes('.') && !url.username && !url.password && url.href.length <= 300 ? url.href : ''
  } catch {
    return ''
  }
}

export interface LeaderApplication {
  name: string
  email: string
  linkedin: string
  /** A RepVera profile or a portfolio. Optional. */
  portfolio: string
  level: string
  /** The kind of hiring they do. Blank before Jan 2027. */
  hires: string
  tools: string[]
  why: string
  employer: string
  /** Works for, advises or owns part of a company that sells hiring tools. */
  vendor: 'Yes' | 'No'
  vendorName: string
  submittedAt: string
}

/** One version of the terms, agreed to once. Added to, never changed. */
export interface Agreement {
  /** TERMS.version in lib/front-row-terms.ts. */
  version: string
  /** SHA-256 of the exact words that were on the page. */
  text: string
  at: string
}

export interface Leader extends LeaderApplication {
  id: string
  decision: LeaderDecision
  /** Stephanie's own line, added to the email. */
  line: string
  /** When the yes or no email went out. Empty until she presses Send. */
  sentAt: string
  /** When the invite to a call went out, and the booking link in it. */
  callSentAt: string
  callUrl: string
  agreements: Agreement[]
}

export interface CompanySubmission {
  name: string
  email: string
  /** Optional on the form, which says Stephanie may call. */
  phone?: string
  tool: string
  website: string
  does: string
  /** The 10 things it wants answered, in its own words. */
  questions: string[]
  /** Up to three things it wants leaders to try, most important first. Optional. */
  tries: string[]
  /** It wants the recordings too. */
  recording: boolean
  submittedAt: string
}

export interface Company extends CompanySubmission {
  id: string
  /** The one question the form asked before Jan 2027. */
  ask: string
  decision: Decision
}
