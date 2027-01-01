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
  body: 'VoiceaRoo puts your team’s voices on your careers page. You send your team one link, they each record an answer to a question, and candidates hear from the people they’d work with.',
  button: 'See how VoiceaRoo works',
} as const

/** The section on the employer value proposition page, right after a company has written its line. */
export const VOICEAROO_EVP = {
  heading: 'Let candidates hear it from your team',
  label: 'From Stephanie, who built VoiceaRoo',
  lines: [
    'VoiceaRoo puts your own team’s voices on your careers page, so candidates hear what it’s like to work there from the people who do.',
    'You send your team one link, they each record an answer to a question, and you approve each one before it goes up.',
  ],
  note: 'I don’t score my own tools, so listen to the sample and decide for yourself.',
} as const

/** The label when RepVera and VoiceaRoo sit side by side. */
export const BUILT_BOTH_LABEL = 'From Stephanie, who built RepVera and VoiceaRoo'

/** The two things she built, side by side for hiring teams: what a candidate is like, and what the company is like. */
export const BUILT_FOR_TEAMS = { repvera: REPVERA_SIDES.hiring, voicearoo: VOICEAROO_TEAMS }

/**
 * VoiceaRoo's own sample careers page, drawn small. The company and the people are made up and the photos are stock
 * (Pexels, free license), so wherever these faces show as a sample, the caption says it's made up.
 */
export const VOICEAROO_SAMPLE = {
  question: 'What would you tell a friend about working here?',
  faces: [
    { name: 'Jenna', job: 'Nurse', src: '/voicearoo/jenna.jpg' },
    { name: 'Marcus', job: 'Billing', src: '/voicearoo/marcus.jpg' },
    { name: 'Otis', job: 'Recruiter', src: '/voicearoo/otis.jpg' },
    { name: 'Andre', job: 'Nurse', src: '/voicearoo/andre.jpg' },
    { name: 'Carol', job: 'Nurse', src: '/voicearoo/carol.jpg' },
    { name: 'Walt', job: 'Accountant', src: '/voicearoo/walt.jpg' },
  ],
  link: 'Listen to a sample careers page',
  caption: 'The company and the people in this sample are made up.',
} as const
