/**
 * VoiceaRoo links, lines and the shared-ownership note, in one place (the same setup as lib/repvera.ts).
 *
 * Stephanie Murray makes hiring.productions and also built VoiceaRoo. Jan 1, 2027, her words: "I want Voice-a-Roo as
 * an option for companies on hiring.productions to see as an option if they're trying to attract the right talent or
 * to show the culture that they have... it can be an offering just like Repvera is to companies."
 *
 * It follows RepVera's rules: no score, no rank, never beside ranked tools, and her note that she built it wherever it
 * is offered. Show several people every time, never one. No prices, results or customer counts here.
 *
 * Both pages below open when VoiceaRoo's company pages launch. Do not put these links live before then.
 */

import { REPVERA_SIDES } from './repvera'
import { LINE_STARTS } from './team-line'

export const VOICEAROO_URL = 'https://voicearoo.com'

/** A VoiceaRoo link tagged with where on hiring.productions it was clicked. */
export function voicearooLink(campaign: string, path: '/companies.html' | '/sample-careers.html' = '/companies.html'): string {
  const q = new URLSearchParams({ utm_source: 'hiring.productions', utm_medium: 'referral', utm_campaign: campaign })
  return `${VOICEAROO_URL}${path}?${q.toString()}`
}

/** What a company gets from VoiceaRoo. `line` mirrors RepVera's hiring line (REPVERA_SIDES.hiring.line). */
export const VOICEAROO_TEAMS = {
  line: 'Let candidates hear what it’s like to work for you.',
  body: 'VoiceaRoo puts your team’s voices on your careers page, so candidates hear from the people they’d work with.',
  button: 'See how VoiceaRoo works',
} as const

/**
 * The last step on the employer value proposition page (Stephanie, Jan 1, 2027: "isn't there a way to bring voicearoo to
 * the bottom of this page to capture the value prop to put on the careers page?"). The team has just said why they stay,
 * and here they say it out loud. The careers page before and after does the selling: "A careers site usually just shows
 * job postings listed, nothing at all".
 *
 * VoiceaRoo sends one question at a time ("Why have you stayed?" is one it suggests), so don't say it sends all three
 * from step 1.
 */
export const VOICEAROO_EVP = {
  heading: 'Put it on your careers page',
  sub: 'Add your line, then add your team’s voices.',
  before: 'Before',
  after: 'After VoiceaRoo',
  added: 'Added with VoiceaRoo',
  note: 'From Stephanie, who built VoiceaRoo. Bramblewood Clinics and its people are made up.',
} as const

/**
 * Why step 3 is worth doing. Research from this decade only (Stephanie, Jan 1, 2027: "too old... can't have that old
 * research. use glassdoor research", then "2023 isn't bad, it's still in this decade it's ok").
 * SiteOne: iCIMS's story about its own customer (the PDF went up March 2023; no dates inside). 55% more completed
 * applications after it overhauled its careers site and added employee videos. Nothing was compared side by side, and the
 * 55% is for all jobs, not the driver jobs. It's one company's result with someone else's software: keep the company's
 * name in the sentence, and keep it off the "After VoiceaRoo" side, so nobody reads it as what VoiceaRoo will do.
 * Glassdoor.com U.S. Site Survey, May to June 2025, 5,979 respondents: "60% of Glassdoor users consider employees they
 * don't personally know to be a valuable source of information." These are people already on Glassdoor, which sells
 * employer branding. Neither one is about voice recordings, so don't say so.
 */
export const VOICEAROO_WHY = [
  {
    stat: '55%',
    text: 'more finished applications at SiteOne, where truck drivers were hard to hire. It redid its careers site and added employee videos.',
    source: 'One company’s result, 2023, from iCIMS, which sold it the software',
    url: 'https://www.icims.com/community/success-stories/siteone/',
  },
  {
    stat: '60%',
    text: 'of people on Glassdoor say employees they don’t know are a valuable source of information about a company.',
    source: 'Glassdoor survey of 5,979 people in the US, 2025',
    url: 'https://www.glassdoor.com/blog/defeating-industry-stereotypes-with-employer-branding/',
  },
] as const

/** The label when RepVera and VoiceaRoo sit side by side. */
export const BUILT_BOTH_LABEL = 'From Stephanie, who built RepVera and VoiceaRoo'

/** The two things she built, side by side for hiring teams: what a candidate is like, and what the company is like. */
export const BUILT_FOR_TEAMS = { repvera: REPVERA_SIDES.hiring, voicearoo: VOICEAROO_TEAMS }

/**
 * One made-up company's careers page, before and after: the same page and the same jobs, with the line
 * from step 2 and the team's faces and voices added above them. The company, the question and the six people are VoiceaRoo's own sample
 * (voicearoo.com/sample-careers.html), and Jenna's words are the ones you hear there. That page carries the credit for
 * the voices. The photos are stock (Pexels, free license), so wherever these show, the words beside them say the people
 * are made up.
 */
export const VOICEAROO_SAMPLE = {
  company: 'Bramblewood Clinics',
  nav: ['About', 'Locations', 'Careers'],
  jobs: [
    { title: 'Clinic nurse', team: 'Nursing', place: 'East clinic' },
    { title: 'Medical assistant', team: 'Medical', place: 'Main clinic' },
    { title: 'Front desk coordinator', team: 'Patient services', place: 'West clinic' },
    { title: 'Accountant', team: 'Finance', place: 'Main clinic' },
    { title: 'Lab technician', team: 'Lab', place: 'Main clinic' },
    { title: 'Night shift nurse', team: 'Nursing', place: 'Main clinic' },
    { title: 'Scheduling coordinator', team: 'Operations', place: 'East clinic' },
    { title: 'Recruiter', team: 'Human resources', place: 'Main clinic' },
    { title: 'Billing specialist', team: 'Finance', place: 'Main clinic' },
    { title: 'Physical therapist', team: 'Therapy', place: 'West clinic' },
    { title: 'Nurse manager', team: 'Nursing', place: 'East clinic' },
    { title: 'Pharmacy technician', team: 'Pharmacy', place: 'Main clinic' },
    { title: 'IT support', team: 'Technology', place: 'Main clinic' },
    { title: 'Clinic manager', team: 'Operations', place: 'West clinic' },
  ],
  /** Its line, in step 2's words. Made up, like the company; the friends come from what Jenna says below. */
  line: [
    { start: LINE_STARTS.join, answer: 'we train them' },
    { start: LINE_STARTS.stay, answer: 'they have friends here' },
  ],
  question: 'What would you tell a friend about working here?',
  /** `at` is how far down each photo is cropped, so every chin and hairline stays in. */
  faces: [
    { name: 'Jenna', job: 'nurse', src: '/voicearoo/jenna.jpg', at: '62%' },
    { name: 'Marcus', job: 'billing', src: '/voicearoo/marcus.jpg', at: '35%' },
    { name: 'Otis', job: 'recruiter', src: '/voicearoo/otis.jpg', at: '45%' },
    { name: 'Andre', job: 'nurse', src: '/voicearoo/andre.jpg', at: '25%' },
    { name: 'Carol', job: 'nurse', src: '/voicearoo/carol.jpg', at: '30%' },
    { name: 'Walt', job: 'accountant', src: '/voicearoo/walt.jpg', at: '50%' },
  ],
  /** What the first face says. */
  said: 'It’s not only work, but it’s also fun. We have friends here.',
  hear: 'Hear all 6 people',
  link: 'Listen to a sample careers page',
  caption: 'The company and the people in this sample are made up.',
} as const
