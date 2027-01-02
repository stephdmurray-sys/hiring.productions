import type { NextRequest } from 'next/server'

/** Where an emailed link points: the live site in production, this deployment on a preview. */
export function siteOrigin(request: NextRequest): string {
  if (process.env.VERCEL_ENV === 'production') return process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hiring.productions'
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return request.nextUrl.origin
}
