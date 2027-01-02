import { notFound } from 'next/navigation'
import type { MemberView, Stage } from '@/lib/front-row-member'
import type { Leader } from '@/lib/front-row-options'
import { TERMS } from '@/lib/front-row-terms'

/**
 * Made-up people for Stephanie to click through the steps with no sign-in.
 * Everything under /front-row/preview saves nothing, sends nothing and
 * doesn't exist on the live site. Delete the folder before this goes live.
 */
export function previewOnly() {
  if (process.env.VERCEL_ENV === 'production') notFound()
}

const blank = { portfolio: '', vendor: 'No', vendorName: '', line: '', sentAt: '', callSentAt: '', callUrl: '', agreements: [] } as const

const person = (p: Partial<Leader> & Pick<Leader, 'id' | 'name' | 'email' | 'linkedin' | 'level' | 'hires' | 'tools' | 'why'>): Leader => ({
  ...blank,
  agreements: [],
  employer: 'Yes',
  decision: 'new',
  submittedAt: '2026-12-31T18:00:00.000Z',
  ...p,
})

export const MAYA = person({
  id: 'maya',
  name: 'Maya Torres',
  email: 'maya@example.com',
  linkedin: 'https://linkedin.com/in/example-maya',
  level: 'Director',
  hires: 'software engineers',
  tools: ['Greenhouse', 'Ashby', 'Gem'],
  why: 'I’ve moved two companies to a new applicant tracking system and trained every hiring manager on it. I can tell you where people get lost in the first week.',
})

export const LEADERS: Leader[] = [
  MAYA,
  person({
    id: 'dev',
    name: 'Dev Patel',
    email: 'dev@example.com',
    linkedin: 'https://linkedin.com/in/example-dev',
    level: 'Senior manager',
    hires: 'store teams',
    tools: ['Lever', 'HireVue', 'Calendly'],
    why: 'I run high volume hiring for 40 stores. I’ve tried most of the video interview tools, and I know which ones candidates quit halfway through.',
    decision: 'call',
    callSentAt: '2026-12-31T20:00:00.000Z',
    callUrl: 'https://example.com/15-minute-call',
  }),
  person({
    id: 'renee',
    name: 'Renee Brooks',
    email: 'renee@example.com',
    linkedin: 'https://linkedin.com/in/example-renee',
    level: 'Director',
    hires: 'nurses',
    tools: ['Workday', 'SmartRecruiters'],
    why: 'I’ve bought and replaced hiring tools at a hospital system with 9,000 employees, so I know what gets past legal and what never does.',
    decision: 'yes',
    sentAt: '2026-12-31T20:30:00.000Z',
    agreements: [{ version: TERMS.version, text: '', at: '2027-01-01T18:00:00.000Z' }],
  }),
]

export const VIEWS: Record<Stage, MemberView> = {
  review: { name: MAYA.name, level: MAYA.level, stage: 'review', callUrl: '', appliedAt: MAYA.submittedAt, agreedAt: '', agreedVersion: '' },
  call: { name: MAYA.name, level: MAYA.level, stage: 'call', callUrl: 'https://example.com/15-minute-call', appliedAt: MAYA.submittedAt, agreedAt: '', agreedVersion: '' },
  terms: { name: MAYA.name, level: MAYA.level, stage: 'terms', callUrl: '', appliedAt: MAYA.submittedAt, agreedAt: '', agreedVersion: '' },
  member: { name: MAYA.name, level: MAYA.level, stage: 'member', callUrl: '', appliedAt: MAYA.submittedAt, agreedAt: '2027-01-01T18:00:00.000Z', agreedVersion: TERMS.version },
}
