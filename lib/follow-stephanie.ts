/**
 * Stephanie's own channels, for the "Follow Stephanie" phones (Dec 4, 2026).
 *
 * A channel shows only when it has a url.
 * To swap a face for a still from one of her videos: save a portrait (9:16) screenshot in
 * public/follow/, then set `still` to { src: '/follow/<file>', kind: 'video' }.
 *
 * Sources: Stephanie, Dec 2026: LinkedIn stephaniemurray11, and @hey_stephaniemurray on both
 * Instagram and TikTok.
 */
export type Channel = {
  id: 'linkedin' | 'instagram' | 'tiktok'
  name: string
  handle: string | null
  url: string | null
  /** Screen color: coral for LinkedIn, where her hiring-team readers are; lavender and indigo for the job seeker apps. */
  tone: 'coral' | 'lavender' | 'indigo'
  still: { src: string; kind: 'face' | 'video' }
}

export const CHANNELS: Channel[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'stephaniemurray11',
    url: 'https://www.linkedin.com/in/stephaniemurray11/',
    tone: 'coral',
    still: { src: '/people/stephanie-solid.webp', kind: 'face' },
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@hey_stephaniemurray',
    url: 'https://www.instagram.com/hey_stephaniemurray/',
    tone: 'lavender',
    still: { src: '/people/stephanie-love.webp', kind: 'face' },
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@hey_stephaniemurray',
    url: 'https://www.tiktok.com/@hey_stephaniemurray',
    tone: 'indigo',
    still: { src: '/people/stephanie-tiktok.webp', kind: 'face' },
  },
]

export const liveChannels = () => CHANNELS.filter((c) => c.url)
