/**
 * Sourcing tools, scored (Stephanie, Dec 5, 2026: "why don't we rate sourcing tools???").
 * Same rules as applicant tracking systems: users 40%, market 25%, value 15%, critics not
 * tracked so the other three share its weight. The data and its sources are in
 * lib/scorecards/sourcing-tools.json; the formulas are the ones every board uses.
 */
import data from '@/lib/scorecards/sourcing-tools.json'
import { MIN_REVIEWS, overallFrom, shrinkToward } from './index'

export interface Src {
  label: string
  url: string
  date: string
}

export interface SourcingTool {
  id: string
  name: string
  domain: string
  line: string
  free?: string
  paid?: string
  priceSrc: Src
  freePlan: boolean
  publicPrice: boolean
  /** What one recruiter pays, read on the vendor's pricing page: a dollar amount, or a word like "Yearly only", "Quote" or "Not listed". */
  month: number | string
  year: number | string
  /** The free option in a few words, for the table. */
  tryFree: string
  suiteDomain?: boolean
  g2: { rating: number; reviews: number; date: string; read: string; url: string; note?: string }
  tranco?: { rank: number; date: string }
  watch?: { text: string; srcs: Src[] }
  reviewsCover?: string
}

export interface SourcingScores {
  user: number
  market: number
  value: number
  overall: number
}

export const sourcingAsOf = data.as_of
export const sourcingTools = data.tools as SourcingTool[]
export const sourcingNotRated = data.notRated
export const sourcingLeftOut = data.leftOut as { name: string; reason: string; src: Src }[]

const r2 = (n: number) => Math.round(n * 100) / 100
const clamp = (n: number) => Math.max(1, Math.min(5, n))
/** No dated baseline yet for any sourcing tool, so momentum sits at the neutral prior, as it does for new ATS entries. */
const MOMENTUM_PRIOR = 2.5

/** Only tools at or over the 25-review minimum get a score. */
const rated = sourcingTools.filter((t) => t.g2.reviews >= MIN_REVIEWS)

const categoryMean = rated.reduce((a, t) => a + t.g2.rating * t.g2.reviews, 0) / rated.reduce((a, t) => a + t.g2.reviews, 0)

export function sourcingScores(t: SourcingTool): SourcingScores {
  const volume = clamp(1 + 1.6 * (Math.log10(t.g2.reviews) - 1))
  const traffic = t.suiteDomain || !t.tranco ? null : clamp(5 - 1.2 * (Math.log10(t.tranco.rank) - 3))
  const footprint = traffic === null ? volume : (volume + traffic) / 2
  const market = r2((footprint + MOMENTUM_PRIOR) / 2)
  const user = shrinkToward(t.g2.rating, t.g2.reviews, categoryMean)
  const value = t.publicPrice ? (t.freePlan ? 5 : 3.5) : 2
  return { user, market, value, overall: overallFrom({ user, market, value }) as number }
}

export interface SourcingRow extends SourcingTool {
  scores: SourcingScores
}

/** Every rated sourcing tool, best first. */
export function sourcingRanked(): SourcingRow[] {
  return rated.map((t) => ({ ...t, scores: sourcingScores(t) })).sort((a, b) => b.scores.overall - a.scores.overall)
}
