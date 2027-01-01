/**
 * The employer value proposition: the questions to ask and the line they turn
 * into (Stephanie, Jan 1, 2027: "did you research
 * how to acquire the value prop from employees?"). "Our team is known for…"
 * had no research behind it, so the line is now the two things studies and
 * practitioners ask employees: why they joined and why they stay. Sources are
 * on the page. Shared by the page and the email, so both say the same thing.
 * Pure functions.
 */
import { lowerFirst } from '@/lib/value-prop-lines'

/** The message a talent leader copies and sends to the team. */
export const ASK = {
  intro: 'Hi! We want to tell candidates what it’s like to work here, in your words. Could you answer 3 questions? Short answers are fine.',
  questions: ['Why did you take this job?', 'Why do you stay? Give me one example.', 'What’s the hardest part of working here?'],
  outro: 'Please be honest. I won’t use your name unless you say it’s okay.',
}

export const ASK_TEXT = [ASK.intro, ASK.questions.map((q, i) => `${i + 1}. ${q}`).join('\n'), ASK.outro].join('\n\n')

/** How each half of the line starts. The boxes carry the same words, so both sides always match. */
export const LINE_STARTS = { join: 'Why people join us:', stay: 'Why they stay:' } as const

export interface TeamAnswers {
  join: string
  stay: string
  hard: string
}

export interface TeamLines {
  /** The line in its two halves, to show one under the other. */
  parts: { start: string; answer: string }[]
  /** The same line in one piece, to copy and to email. */
  mainLine: string
  /** What to say about the hard part, without repeating the line. */
  hardLine: string
  /** True once the line itself has no blanks. */
  lineReady: boolean
  /** True once every answer is in. */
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

/**
 * An answer, ready to follow "Why people join us:". A colon takes a thing ("the people") and a sentence ("they get a
 * real say in what we build") the same way, so nothing in the line has to change with what gets typed. It used to be
 * "because", which turned into "because of" for some answers and didn't match the box (Stephanie, Jan 1, 2027).
 */
const reason = (x: string) =>
  asThey(lowerFirst(oneLine(x).replace(/^(?:(?:i|we|people|they) (?:join|joined|stay|stayed|took (?:this|the) job)(?: us| here)? )?because (?:of )?/i, '')))

const hardPart = (x: string) => asThey(lowerFirst(oneLine(x).replace(/^because (?:of )?/i, '').replace(/^(?:i(?:[’']d)? (?:think|say) )?(?:the |our )?(?:hardest|hard) (?:part|thing)(?: of working here| here)? is /i, '')))

export function teamLines(a: TeamAnswers): TeamLines {
  const join = reason(a.join)
  const stay = reason(a.stay)
  const hard = hardPart(a.hard)
  const j = join || '[your answer]'
  const s = stay || '[your answer]'
  const h = hard || '[your answer]'

  const parts = [
    { start: LINE_STARTS.join, answer: j },
    { start: LINE_STARTS.stay, answer: s },
  ]

  return {
    parts,
    mainLine: parts.map((p) => `${p.start} ${p.answer}.`).join(' '),
    hardLine: `People here will tell you the hardest part: ${h}.`,
    lineReady: Boolean(join && stay),
    filled: Boolean(join && stay && hard),
  }
}
