import followData from './follow.json'

/**
 * Who to follow, read from follow.json. Every page and feed takes people from here, never from the JSON,
 * because of one rule: a person marked proposed (Stephanie hasn't said yes yet) shows on previews with a
 * "Proposed" label and never on the live site.
 */

export type FollowSide = 'seekers' | 'hiring'
export type Vibe = 'funny' | 'helpful' | 'both'

export interface Person {
  id: string
  name: string
  known: string
  side: FollowSide
  vibe: Vibe
  why: string
  photo: string | null
  /** A plain disclosure shown with the person, e.g. who they work for when we rate that company. */
  note?: string
  /** The group this person sits in; people without one sit in their side's main row. */
  group?: string
  /** Not approved by Stephanie yet: previews only. */
  proposed?: boolean
  /** Their own following on one platform, and the day it was read from their public profile. */
  followers?: { n: number; on: string; read: string }
  links: { label: string; url: string }[]
}

export interface FollowRow {
  side: FollowSide
  group?: string
  /** leaders: big rows with the follower count. cards: the compact cast cards. */
  kind: 'leaders' | 'cards'
  title: string
  lead?: string
}

const live = process.env.VERCEL_ENV === 'production'
export const people = (followData.people as Person[]).filter((p) => !(live && p.proposed))

export const inRow = (r: FollowRow) =>
  people
    .filter((p) => p.side === r.side && (p.group ?? null) === (r.group ?? null))
    .sort((a, b) => (r.kind === 'leaders' ? (b.followers?.n ?? 0) - (a.followers?.n ?? 0) : 0))

export const rows = (followData.rows as FollowRow[]).filter((r) => inRow(r).length > 0)
export const leaderRows = rows.filter((r) => r.kind === 'leaders')
export const cardRows = rows.filter((r) => r.kind === 'cards')

/** The recruiters and talent leaders at the top of the page, biggest following first. */
export const leaders = leaderRows.flatMap(inRow).sort((a, b) => (b.followers?.n ?? 0) - (a.followers?.n ?? 0))

/** The faces on the page header and the bands: the biggest followings that have a confirmed photo. */
export const leaderFaces = (n: number) => leaders.filter((p) => p.photo).slice(0, n)

/** 388038 reads 388K; 1491630 reads 1.5M. */
export const shortCount = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1).replace(/\.0$/, '')}M` : `${Math.round(n / 1000)}K`)

export const followChecked = followData.checked
