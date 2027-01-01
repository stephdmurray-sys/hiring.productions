/**
 * The lines the value proposition builder writes (Stephanie, Nov 15, 2026),
 * pulled out of the builder so the page and the "email me my lines" email
 * say exactly the same thing. Pure functions, no imports.
 */

export const SHRM_LINKEDIN = 'https://www.shrm.org/mena/topics-tools/news/organizational-employee-development/how-to-write-seo-enhanced-linkedin-profile'

export const clean = (s: string) => s.trim().replace(/[.\s]+$/, '')
export const article = (s: string) => (/^[aeiou]/i.test(s) ? 'an' : 'a')
export const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s)

export interface VpMoment {
  where: string
  note: string
  text: string
  src?: { label: string; url: string }
}

export interface VpLines {
  mainLine: string
  moments: VpMoment[]
  /** True once "known for", "so" and the role are all filled in, so every line reads as theirs, with no blanks. */
  filled: boolean
}

// "attracting great candidates" reads as "…, and for attracting great candidates"; "launches land on time" as "…, so launches land on time".
const NOT_ING = new Set(['thing', 'things', 'nothing', 'something', 'anything', 'everything', 'morning', 'evening', 'during', 'bring', 'spring', 'string', 'king', 'ring', 'wing', 'sing'])

export function valuePropLines(knownValue: string, soValue: string, roleValue: string): VpLines {
  const kClean = lowerFirst(clean(knownValue).replace(/^(i[’']m )?known for /i, ''))
  const sClean = lowerFirst(clean(soValue).replace(/^so,? /i, ''))
  const k = kClean || '[what people say]'
  const s = sClean || '[what changes because of it]'
  const rClean = lowerFirst(clean(roleValue))
  const r = rClean || '[your job]'
  const a = article(r)
  const first = s.split(/\s+/)[0].toLowerCase()
  const ger = /^[a-z]{3,}ing$/.test(first) && !NOT_ING.has(first)
  const then = ger ? `, and for ${s}` : `, so ${s}`

  const mainLine = `I’m known for ${k}${then}.`

  // The moments people freeze. Each says the same thing in the way that moment needs.
  const moments: VpMoment[] = [
    { where: '“Tell me about yourself”', note: 'Then tell one time it happened.', text: `I’m ${a} ${r}. The people I’ve worked with know me for ${k}${then}.` },
    { where: '“What would your last manager say about you?”', note: 'You’re repeating what they said, so it doesn’t feel like bragging.', text: ger ? `They’d say I’m known for ${k}, and for ${s}.` : `They’d say I’m known for ${k}. It’s why ${s}.` },
    { where: '“So, what do you do?”', note: 'For networking and coffee chats. Short on purpose.', text: `I’m ${a} ${r}, and I’m known for ${k}.` },
    {
      where: 'First line of your LinkedIn About or a cover letter',
      note: 'The About section is the place to be more personal.',
      text: `I’m ${a} ${r} known for ${k}${then}.`,
      src: { label: 'SHRM', url: SHRM_LINKEDIN },
    },
  ]

  return { mainLine, moments, filled: Boolean(kClean && sClean && rClean) }
}
