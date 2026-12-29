/**
 * The sheets on /buried-in-applicants: what people type, and the plain text each Copy button hands them.
 * Plain text on purpose, so a sheet pastes cleanly into an email, a doc or a chat. The scoring sheet is
 * tab-separated, so it lands in Excel or Google Sheets as a grid with working totals.
 */

export interface SheetState {
  role: string
  outcome: string
  musts: string[]
  nice: string
  decider: string
  /** One entry per rule in RULES: how many people it turned away, and who you would have called. */
  rules: { count: string; called: string }[]
  job: string
  questions: string[]
}

export const RULES: { rule: string; todo: string }[] = [
  { rule: 'Permission to work in this country', todo: 'Keep it if you can’t sponsor a visa for this job, and ask everyone the same question.' },
  { rule: 'A license or certification', todo: 'Keep it if nobody can legally do the job without one.' },
  { rule: 'Where they live', todo: 'Turn it off if they could work from anywhere you can hire. If they’d need to move, ask them first.' },
  { rule: 'Years of experience', todo: 'Turn it off and read their two answers from step 3.' },
]

/** Example questions by job. The first pair works for any job, with one part to fill in. */
export const EXAMPLES: { job: string; questions: [string, string] }[] = [
  {
    job: 'Any job',
    questions: ['Tell us about the last time [the hardest part of this job] went wrong. What did you do first?', 'What do people who are new to this work usually get wrong?'],
  },
  {
    job: 'Customer support',
    questions: ['Tell us about a customer you couldn’t give what they wanted. What did you say to them?', 'Someone writes in for the third time about the same problem. What do you check first?'],
  },
  {
    job: 'Sales',
    questions: ['Walk us through the last deal you lost. When did you know?', 'What do you do right after a good first call ends?'],
  },
  {
    job: 'Accounting',
    questions: ['Which part of closing the month takes you the longest, and what have you done about it?', 'Tell us about two numbers that should have matched and didn’t. How did you find out why?'],
  },
  {
    job: 'Software engineering',
    questions: ['What’s the last thing you shipped that broke, and how did you find out?', 'Tell us about something you talked your team out of building.'],
  },
  {
    job: 'Marketing',
    questions: ['Tell us about a campaign that didn’t work. What did you change next?', 'Which number do you check first each week, and why that one?'],
  },
  {
    job: 'Project management',
    questions: ['Tell us about a project that was going to be late. Who did you tell first, and what did you say?', 'What do you need to know before you’ll agree to a deadline?'],
  },
]

export const SCALE: { points: string; means: string }[] = [
  { points: '0', means: 'There’s nothing about it.' },
  { points: '1', means: 'They mention it.' },
  { points: '2', means: 'They give a real example and say what they did.' },
]

export const MUSTS = 4
export const SCORE_ROWS = 25
const ORDER = ['First', 'Second', 'Third', 'Fourth']

export const emptyState = (): SheetState => ({
  role: '',
  outcome: '',
  musts: Array(MUSTS).fill(''),
  nice: '',
  decider: '',
  rules: RULES.map(() => ({ count: '', called: '' })),
  job: EXAMPLES[0].job,
  questions: [...EXAMPLES[0].questions],
})

/** Whatever was saved in this browser, checked field by field, so an old or broken save never breaks the page. */
export function readState(raw: unknown): SheetState {
  const base = emptyState()
  if (!raw || typeof raw !== 'object') return base
  const r = raw as Record<string, unknown>
  const text = (v: unknown, fallback = '') => (typeof v === 'string' ? v.slice(0, 2000) : fallback)
  const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : [])
  return {
    role: text(r.role),
    outcome: text(r.outcome),
    musts: base.musts.map((_, i) => text(list(r.musts)[i])),
    nice: text(r.nice),
    decider: text(r.decider),
    rules: base.rules.map((_, i) => {
      const saved = (list(r.rules)[i] ?? {}) as Record<string, unknown>
      return { count: text(saved.count), called: text(saved.called) }
    }),
    job: EXAMPLES.some((e) => e.job === r.job) ? (r.job as string) : base.job,
    questions: base.questions.map((q, i) => text(list(r.questions)[i], q)),
  }
}

const BLANK = '____________________'
const or = (v: string, blank = BLANK) => v.trim() || blank
const roleOr = (s: SheetState) => or(s.role, '[job title]')

export function goodText(s: SheetState): string {
  return [
    'What good looks like',
    '',
    `The job: ${or(s.role)}`,
    `Six months in, they will have: ${or(s.outcome)}`,
    '',
    'They have to be able to:',
    ...s.musts.map((m, i) => `${i + 1}. ${or(m)}`),
    '',
    `Nice to have, and nobody loses points without it: ${or(s.nice)}`,
    `Who makes the final call, and by when: ${or(s.decider)}`,
  ].join('\n')
}

export function rulesText(s: SheetState): string {
  return [
    'Who did our own rules turn away?',
    '',
    'Open the last 20 people each rule turned away. If you would have called even one of them, change the rule, unless the law requires it.',
    '',
    ...RULES.flatMap((r, i) => [
      `${i + 1}. ${r.rule}`,
      r.todo,
      `How many it turned away: ${or(s.rules[i].count)}`,
      `Who we would have called: ${or(s.rules[i].called)}`,
      '',
    ]),
    'Check again in a week.',
  ].join('\n')
}

export function questionsText(s: SheetState): string {
  return s.questions.map((q, i) => `${i + 1}. ${or(q)}`).join('\n')
}

/** What each column of the scoring sheet is called: the must haves they filled in, or four plain names until they do. */
export function scoreColumns(s: SheetState): string[] {
  const filled = s.musts.map((m) => m.trim()).filter(Boolean)
  return [...(filled.length ? filled : ORDER.map((o) => `${o} must have`)), 'Answer to question 1', 'Answer to question 2']
}

/** One spreadsheet cell: no tabs or line breaks, and nothing at the start a spreadsheet would read as a formula. */
const cell = (v: string) => v.replace(/\s+/g, ' ').trim().replace(/^[=+\-@"“”]+\s*/, '')

/** Tab-separated, meant for cell A1 of an empty sheet: a header, a row per applicant with its total, then the scale. */
export function scoreText(s: SheetState): string {
  const cols = scoreColumns(s)
  const last = String.fromCharCode(65 + cols.length)
  const head = ['Applicant', ...cols.map(cell), `Total out of ${cols.length * 2}`, 'What happens next'].join('\t')
  const rows = Array.from({ length: SCORE_ROWS }, (_, i) => {
    const n = i + 2
    const range = `B${n}:${last}${n}`
    return ['', ...cols.map(() => ''), `=IF(COUNT(${range})=0,"",SUM(${range}))`, ''].join('\t')
  })
  return [head, ...rows, '', ...SCALE.map((x) => `Score ${x.points}: ${x.means}`)].join('\n')
}

export function askText(s: SheetState): string {
  return [
    'Hi [first name],',
    `You’re on the shortlist for the ${roleOr(s)} job, and I’d like to see how you work before we talk.`,
    'Could you send me one thing that shows it? A project you’re proud of, a LinkedIn recommendation, or a few words from someone you’ve worked with would all be great.',
    'If you don’t have anything handy, no problem. It won’t count against you, and we’ll talk either way.',
    '[Your name]',
  ].join('\n\n')
}

export function noText(s: SheetState): string {
  return [
    'Hi [first name],',
    `Thanks for applying for the ${roleOr(s)} job. I read your application, and we’re going ahead with other people.`,
    'We went with people whose applications showed more of [the must have that decided it].',
    'I wanted you to hear that from me now so you’re not left waiting.',
    '[Your name]',
  ].join('\n\n')
}

export function noAfterTalkText(s: SheetState): string {
  return [
    'Hi [first name],',
    `Thank you for the time you spent talking with us about the ${roleOr(s)} job. We’ve chosen someone else.`,
    'It came down to [the must have that decided it]. What we liked most about you was [one specific thing they said or did].',
    'I’m sorry it isn’t better news.',
    '[Your name]',
  ].join('\n\n')
}
