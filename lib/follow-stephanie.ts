/**
 * Stephanie's own channels, for the "Follow Stephanie" phones (Dec 4, 2026).
 *
 * A channel shows only when it has a url, so TikTok stays hidden until its handle is filled in.
 * To swap a face for a still from one of her videos: save a portrait (9:16) screenshot in
 * public/follow/, then set `still` to { src: '/follow/<file>', kind: 'video' }.
 *
 * Sources: LinkedIn confirmed by Stephanie (Dec 2026). Instagram @repvera_founder is the
 * account her daily Instagram content feed runs on. TikTok: waiting on the handle from her.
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
    handle: '@repvera_founder',
    url: 'https://www.instagram.com/repvera_founder/',
    tone: 'lavender',
    still: { src: '/people/stephanie-love.webp', kind: 'face' },
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: null,
    url: null,
    tone: 'indigo',
    still: { src: '/people/stephanie-worth.webp', kind: 'face' },
  },
]

export const liveChannels = () => CHANNELS.filter((c) => c.url)
