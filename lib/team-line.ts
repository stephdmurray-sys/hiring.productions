/**
 * The employer value proposition: the questions to ask, the line they turn
 * into and the note that checks it (Stephanie, Jan 1, 2027: "did you research
 * how to acquire the value prop from employees?"). "Our team is known for…"
 * had no research behind it, so the line is now the two things studies and
 * practitioners ask employees: why they joined and why they stay. Sources are
 * on the page. Shared by the page and the email, so both say the same thing.
 * Pure functions.
 */
import { article, clean, lowerFirst, type VpMoment } from '@/lib/value-prop-lines'

/** The message a talent leader copies and sends to the team. */
export const ASK = {
  intro: 'Hi! We’re working on how we tell candidates what it’s like to work here, and I’d rather hear it from you. Could you answer these 3 questions? Short answers are fine.',
  questions: ['Why did you take this job?', 'Why do you stay? Tell me about one time that was true.', 'What’s the hardest part of working here?'],
  outro: 'Please be honest. I won’t share your name unless you say it’s okay.',
}

export const ASK_TEXT = [ASK.intro, ASK.questions.map((q, i) => `${i + 1}. ${q}`).join('\n'), ASK.outro].join('\n\n')

/** Phillips, Academy of Management Journal, 1998: 40 studies of realistic job previews. */
const HONEST_SRC = { label: 'Academy of Management Journal', url: 'https://pure.psu.edu/en/publications/effects-of-realistic-job-previews-on-multiple-organizational-outc/' }

export interface TeamAnswers {
  join: string
  stay: string
  hard: string
  role: string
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

/** One line, with no full stop at the end. */
const oneLine = (s: string) => clean(s.replace(/\s+/g, ' '))

/** "Because their manager backs them." becomes "their manager backs them". */
const reason = (s: string) => lowerFirst(oneLine(s).replace(/^(?:(?:people|they) (?:join|joined|stay|stayed)(?: us| here)? )?because /i, ''))

export function teamLines(a: TeamAnswers): TeamLines {
  const join = reason(a.join)
  const stay = reason(a.stay)
  const hard = lowerFirst(oneLine(a.hard))
  const role = lowerFirst(oneLine(a.role))
  const j = join || '[why they joined]'
  const s = stay || '[why they stay]'
  const h = hard || '[the hardest part]'
  const r = role || '[the role]'

  const mainLine = `People join us because ${j}, and they stay because ${s}.`

  return {
    mainLine,
    moments: [
      {
        where: '“What’s it like to work there?”',
        text: `People here say they joined because ${j}, and they stay because ${s}. They’ll also tell you the hard part: ${h}.`,
        note: 'Tell them the hard part too. Across 40 studies, being upfront about the job was tied to fewer people quitting.',
        src: HONEST_SRC,
      },
      {
        where: '“Why should I take this job?”',
        text: `The people on this team stay because ${s}. Want to talk to one of them?`,
        note: 'Have somebody on the team ready to take that call.',
      },
      { where: 'Your first message to a candidate', text: `I’m hiring ${article(r)} ${r}. ${mainLine} Open to a quick call?`, note: '' },
      { where: 'First lines of the job post', text: `${mainLine} Now we’re hiring ${article(r)} ${r}.`, note: '' },
    ],
    check: `Thank you for your answers! This is how we’d like to describe working here:\n\n“${mainLine}”\n\nDoes that sound true to you? What would you change?`,
    lineReady: Boolean(join && stay),
    filled: Boolean(join && stay && hard && role),
  }
}
