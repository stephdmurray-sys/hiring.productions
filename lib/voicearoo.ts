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
 * Why step 3 is worth doing. Recent research only (Stephanie, Jan 1, 2027, on a 2009 study: "too old... can't have that
 * old research"). Connectr, State of Candidate Experience 2025, 2,021 candidates, asked Nov 2024 to Jan 2025: "What
 * sources do candidates trust the most when reviewing an employer?" First hand experiences shared by current employees
 * 45%, examples of real experiences in the company 23%, anonymous reviews 11%, published policies 8%, types of people
 * hired 6%, news 6%. Connectr sells hiring software; the research section on the page says so. The report doesn't say
 * where the candidates live. It didn't ask about voice recordings, so don't say it did.
 */
export const VOICEAROO_WHY = {
  stat: '45%',
  text: 'of candidates say they trust current employees the most when they look at an employer. Anonymous reviews got 11%.',
  source: 'Connectr survey of 2,021 candidates, 2025',
  url: 'https://cdn.prod.website-files.com/676566d9a1762ef0b8359c47/67c5c621c1282385cf9735ea_State%20of%20Candidate%20Experience%202025%20-%20Full%20Version%20-%20Public%20-%20Released.pdf',
} as const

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
