/**
 * The rules for recording visits with Microsoft Clarity (Jan 2, 2027).
 *
 * Nothing is recorded until a visitor says yes, on any page, in any country.
 * Clarity needs a yes from visitors in Europe, the UK and Switzerland, and
 * asking everyone is one simple rule instead of guessing where people are.
 * A browser that sends the Global Privacy Control signal counts as a no.
 *
 * It only ever runs on the real site, so previews never add recordings.
 */
export const CLARITY_ID = 'wqmovtuagm'
export const CLARITY_HOME = `https://clarity.microsoft.com/projects/view/${CLARITY_ID}/dashboard`

const LIVE_HOST = 'hiring.productions'
const ANSWER_KEY = 'hp_visit_recording'
/** Clarity treats a yes as good for up to nine months, so we ask again after that. */
const ANSWER_DAYS = 270

export type Answer = 'yes' | 'no'

/** Pages that hold somebody's details, or a private link in the address. Never recorded, and nobody is asked there. */
const PRIVATE_PAGES = [
  '/admin',
  '/auth',
  '/sign-in',
  '/dashboard',
  '/onboarding',
  '/unsubscribed',
  '/consider-me',
  '/front-row/thanks',
  '/front-row/my-page',
  '/front-row/sign-in',
  '/front-row/preview',
]

export function isPrivatePage(path: string): boolean {
  return PRIVATE_PAGES.some((p) => path === p || path.startsWith(`${p}/`))
}

/** The scorecard and interview practice put the job title someone typed in the address. */
export function hasTypedWords(search: string): boolean {
  return new URLSearchParams(search).has('role')
}

/** The browser itself tells every site not to share this person's data. */
export function browserSaysNo(): boolean {
  return Boolean((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl)
}

export function readAnswer(now = Date.now()): Answer | null {
  if (browserSaysNo()) return 'no'
  try {
    const [answer, at] = (window.localStorage.getItem(ANSWER_KEY) ?? '').split(':')
    if (answer !== 'yes' && answer !== 'no') return null
    return now - Number(at) < ANSWER_DAYS * 24 * 60 * 60 * 1000 ? answer : null
  } catch {
    // No storage means we couldn't remember a no, so don't ask and don't record.
    return 'no'
  }
}

export function saveAnswer(answer: Answer): void {
  try {
    window.localStorage.setItem(ANSWER_KEY, `${answer}:${Date.now()}`)
  } catch {
    // private mode
  }
  if (answer === 'no') forgetClarity()
}

/** Clears Clarity's own cookies, including ones left from before we asked. */
export function forgetClarity(): void {
  for (const name of ['_clck', '_clsk']) {
    for (const domain of ['', `; domain=.${LIVE_HOST}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`
  }
}

type ClarityQueue = { (...args: unknown[]): void; q?: unknown[][] }

/** Starts Clarity once. Call it only after a yes. */
export function startClarity(): void {
  const w = window as Window & { clarity?: ClarityQueue }
  if (window.location.hostname !== LIVE_HOST || w.clarity) return
  const queue: ClarityQueue = (...args) => {
    ;(queue.q = queue.q ?? []).push(args)
  }
  w.clarity = queue
  // Yes to recording, no to sharing anything with Microsoft's ads.
  queue('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`
  document.head.appendChild(s)
}

export function clarityIsRunning(): boolean {
  return Boolean((window as Window & { clarity?: unknown }).clarity)
}
