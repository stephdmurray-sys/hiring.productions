/**
 * The employer value proposition: the questions to ask, the line they turn
 * into and the note that checks it (Stephanie, Jan 1, 2027: "did you research
 * how to acquire the value prop from employees?"). "Our team is known for…"
 * had no research behind it, so the line is now the two things studies and
 * practitioners ask employees: why they joined and why they stay. Sources are
 * on the page. Shared by the page and the email, so both say the same thing.
 * Pure functions.
 */
import { lowerFirst, type VpMoment } from '@/lib/value-prop-lines'

/** The message a talent leader copies and sends to the team. */
export const ASK = {
  intro: 'Hi! We want to tell candidates what it’s like to work here, in your words. Could you answer 3 questions? Short answers are fine.',
  questions: ['Why did you take this job?', 'Why do you stay? Give me one example.', 'What’s the hardest part of working here?'],
  outro: 'Please be honest. I won’t use your name unless you say it’s okay.',
}

export const ASK_TEXT = [ASK.intro, ASK.questions.map((q, i) => `${i + 1}. ${q}`).join('\n'), ASK.outro].join('\n\n')

export interface TeamAnswers {
  join: string
  stay: string
  hard: string
}

export interface TeamLines {
  mainLine: string
  moments: VpMoment[]
  /** The note that asks the team if the line is true. */
  check: string
  /** True once the line itself has no blanks. */
  lineReady: boolean
  /** True once every answer is in, so nothing below has a blank. */
  filled: boolean
}

/** One line, with no end punctuation. */
const oneLine = (x: string) => x.replace(/\s+/g, ' ').trim().replace(/[\s.!?,;:…]+$/, '')

/** People answer as "I". Candidates hear it as "they". */
const SWAPS: [RegExp, string][] = [
  [/\bI[’']m\b|\bI am\b/gi, 'they’re'],
  [/\bI was\b/gi, 'they were'],
  [/\bI[’'](ve|d|ll)\b/gi, 'they’$1'],
  [/\bI\b/g, 'they'],
  [/^i\b/, 'they'],
  [/\bmyself\b/gi, 'themselves'],
  [/\bmine\b/gi, 'theirs'],
  [/\bmy\b/gi, 'their'],
  [/\bme\b/g, 'them'],
]
const asThey = (x: string) => SWAPS.reduce((t, [from, to]) => t.replace(from, to), x)

const PRONOUN = /^(?:they|we|you|it|there|he|she|nobody|everybody|everyone|this|that)\b/i
const VERB =
  /[’'](?:s|re|ve|ll|d)\b(?! \w+$)|\b(?:is|are|was|were|be|has|have|had|do|does|did|can|could|will|would|isn[’']t|aren[’']t|don[’']t|doesn[’']t|get|gets|got|go|goes|let|lets|care|cares|cared|matter|matters|love|loves|like|likes|feel|feels|know|knows|trust|trusts|listen|listens|help|helps|make|makes|made|pay|pays|give|gives|gave|work|works|back|backs|support|supports|teach|teaches|learn|grow|grows|treat|treats|respect|respects|keep|keeps|stay|stays|show|shows|want|wants|believe|believes|see|sees|build|builds|run|runs|say|says|hire|hires|invest|invests|promote|promotes)\b/i

/** A thing ("flexible hours") needs "because of"; a sentence ("they have flexible hours") doesn't. */
const isThing = (x: string) => x.split(' ').length <= 5 && !PRONOUN.test(x) && !(VERB.test(x) && !/^(?:the |their |our |great |good |fair |better )?(?:pay|work|support|trust|respect|help|love)\b(?: (?:and|from|of|for) |$)|[’']s (?:support|help|trust|respect|leadership)$/i.test(x))

/** An answer as the words after "because": "I love my team." becomes "they love their team". */
function reason(x: string): string {
  const line = oneLine(x)
  const cut = line.replace(/^(?:(?:i|we|people|they) (?:join|joined|stay|stayed|took (?:this|the) job)(?: us| here)? )?because /i, '')
  const t = asThey(cut !== line ? cut : lowerFirst(line))
  return cut === line && t && isThing(t) ? `of ${t}` : t
}

const hardPart = (x: string) => asThey(lowerFirst(oneLine(x).replace(/^(?:i(?:[’']d)? (?:think|say) )?(?:the |our )?(?:hardest|hard) (?:part|thing)(?: of working here| here)? is /i, '')))

export function teamLines(a: TeamAnswers): TeamLines {
  const join = reason(a.join)
  const stay = reason(a.stay)
  const hard = hardPart(a.hard)
  const j = join || '[why they joined]'
  const s = stay || '[why they stay]'
  const h = hard || '[the hardest part]'

  const mainLine = `People join us because ${j}, and they stay because ${s}.`

  return {
    mainLine,
    moments: [
      {
        where: '“What’s it like to work there?”',
        text: `People here say they joined because ${j}, and they stay because ${s}. They’ll also tell you the hard part: ${h}.`,
        note: 'Say the hard part too. They’ll find out anyway.',
      },
      {
        where: '“Why should I take this job?”',
        text: `The people on this team stay because ${s}. Want to talk to one of them?`,
        note: 'Have somebody on the team ready to take that call.',
      },
    ],
    check: `Thank you for your answers! Here’s how we’d like to say it:\n\n“${mainLine}”\n\nDoes that sound true to you? What would you change?`,
    lineReady: Boolean(join && stay),
    filled: Boolean(join && stay && hard),
  }
}
