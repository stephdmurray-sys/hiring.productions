/**
 * The six signs behind "Is this job even real?". The signs are Stephanie's,
 * word for word (Nov 14, 2026). The reason under each one, and which signs
 * mean "walk away" on their own, come from the source named with it, all read
 * Dec 30, 2026.
 */
export const JOB_SIGNS_CHECKED = '2026-12-30'

export interface JobSign {
  id: string
  sign: string
  /** Enough on its own to walk away. The others mean check first, and two of them together mean walk away. */
  stop: boolean
  why: string
  src: { label: string; url: string }
}

export const JOB_SIGNS: JobSign[] = [
  {
    id: 'pay',
    sign: 'They ask you to pay for anything: training, equipment, a background check.',
    stop: true,
    why: 'Honest employers never ask you to pay to get a job.',
    src: { label: 'Federal Trade Commission', url: 'https://consumer.ftc.gov/articles/job-scams' },
  },
  {
    id: 'email',
    sign: 'The email comes from a lookalike address, such as amazon-jobs.net in place of amazon.com.',
    stop: true,
    why: 'Writing from an address that isn’t the company’s own is on the FBI’s list of hiring scam signs.',
    src: { label: 'FBI, January 2020', url: 'https://www.ic3.gov/PSA/2020/PSA200121' },
  },
  {
    id: 'interview',
    sign: 'They offer you the job with no real interview.',
    stop: true,
    why: 'A job offer with great pay and no formal interview is likely a scam.',
    src: { label: 'Better Business Bureau, May 2024', url: 'https://www.bbb.org/en/us/article/tips/12261-bbb-tip-employment-scams' },
  },
  {
    id: 'app',
    sign: 'They push the conversation to WhatsApp, Telegram or another private app.',
    stop: false,
    why: 'If you never applied and they found you on WhatsApp or Telegram, ignore it. Employers don’t reach out that way.',
    src: { label: 'Federal Trade Commission, April 2026', url: 'https://consumer.ftc.gov/consumer-alerts/2026/04/job-offer-text-probably-scam' },
  },
  {
    id: 'site',
    sign: 'You can’t find the job on the company’s own website.',
    stop: false,
    why: 'Fake jobs show up on job boards and never on the company’s own website.',
    src: { label: 'FBI, January 2020', url: 'https://www.ic3.gov/PSA/2020/PSA200121' },
  },
  {
    id: 'salary',
    sign: 'The pay is far above what the job usually pays.',
    stop: false,
    why: 'Jobs that seem too good to be true probably are.',
    src: { label: 'Better Business Bureau, May 2024', url: 'https://www.bbb.org/en/us/article/tips/12261-bbb-tip-employment-scams' },
  },
]

export type JobVerdict = 'fine' | 'check' | 'walk'

/** Any "stop" sign, or two of the others, means walk away. One of the others means check first. */
export function jobVerdict(ids: string[]): JobVerdict {
  const seen = JOB_SIGNS.filter((s) => ids.includes(s.id))
  if (seen.some((s) => s.stop) || seen.length > 1) return 'walk'
  return seen.length === 1 ? 'check' : 'fine'
}

export const JOB_REPORT = { label: 'reportfraud.ftc.gov', url: 'https://reportfraud.ftc.gov' }
export const JOB_VERIFY_SRC = 'https://consumer.ftc.gov/consumer-alerts/2023/08/scammers-impersonate-well-known-companies-recruit-fake-jobs-linkedin-other-job-platforms'

export const JOB_VERDICTS: Record<JobVerdict, { title: string; lead: string; steps: string[] }> = {
  fine: {
    title: 'It looks fine so far.',
    lead: 'You didn’t see any of the six signs. Nobody can promise a job is real from a list, so do two things before you apply.',
    steps: [
      'Find the job on the company’s own website and apply there.',
      'Keep your bank details and Social Security number to yourself until you’re hired.',
    ],
  },
  check: {
    title: 'Check before you reply.',
    lead: 'You saw one sign. It could still be a real job, so find out before you send anything.',
    steps: [
      'Look up the company’s phone number yourself. Don’t use one the recruiter gave you.',
      'Call and ask if the job is open and if the recruiter works there.',
      'If nobody can confirm it, walk away.',
    ],
  },
  walk: {
    title: 'Walk away from this one.',
    lead: 'Signs like these are how job scams work. You don’t owe them a reply.',
    steps: [
      'Don’t send money, your bank details or your Social Security number.',
      'Report the posting to the job board it’s on, and to the Federal Trade Commission.',
      'If you already sent money, call the company you used to send it and ask them to reverse it.',
    ],
  },
}
