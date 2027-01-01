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
 * The section on the employer value proposition page, right after a company has written its line. Stephanie, Jan 1, 2027:
 * "Could there be a careers site before Voicearoo and then after? The promoting on value prop needs some work and it's
 * really wordy". So the two pages do the selling, with one line above them and one button below.
 */
export const VOICEAROO_EVP = {
  heading: 'Every company says it’s a great place to work. Let your team say why.',
  before: 'Before VoiceaRoo',
  after: 'After VoiceaRoo',
  note: 'From Stephanie, who built VoiceaRoo to put your team’s voices on your careers page. This company and its people are made up.',
} as const

/** The label when RepVera and VoiceaRoo sit side by side. */
export const BUILT_BOTH_LABEL = 'From Stephanie, who built RepVera and VoiceaRoo'

/** The two things she built, side by side for hiring teams: what a candidate is like, and what the company is like. */
export const BUILT_FOR_TEAMS = { repvera: REPVERA_SIDES.hiring, voicearoo: VOICEAROO_TEAMS }

/**
 * One made-up company's careers page, before and after. The company, the question and the six people are VoiceaRoo's own
 * sample (voicearoo.com/sample-careers.html), and Andre's words are the ones you hear there. That page carries the
 * credit for the voices. All photos are stock (Pexels, free license; before-team.jpg is pexels.com/photo/6129507), so
 * wherever these show, the words beside them say the people are made up.
 */
export const VOICEAROO_SAMPLE = {
  company: 'Bramblewood Clinics',
  before: {
    photo: '/voicearoo/before-team.jpg',
    heading: 'A great place to work',
    body: 'We offer a collaborative culture, competitive benefits and opportunities to grow.',
  },
  question: 'What would you tell a friend about working here?',
  faces: [
    { name: 'Andre', job: 'nurse', src: '/voicearoo/andre.jpg' },
    { name: 'Otis', job: 'recruiter', src: '/voicearoo/otis.jpg' },
    { name: 'Carol', job: 'nurse', src: '/voicearoo/carol.jpg' },
    { name: 'Marcus', job: 'billing', src: '/voicearoo/marcus.jpg' },
    { name: 'Jenna', job: 'nurse', src: '/voicearoo/jenna.jpg' },
    { name: 'Walt', job: 'accountant', src: '/voicearoo/walt.jpg' },
  ],
  /** What the first face says, next to the before page's "competitive benefits". */
  said: 'The insurance is really nice. It’s really nice to not have to worry about my health.',
  hear: 'Hear all 6 people',
  link: 'Listen to a sample careers page',
  caption: 'The company and the people in this sample are made up.',
} as const
