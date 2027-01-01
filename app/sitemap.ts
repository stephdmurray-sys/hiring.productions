import { atsProfiles } from '@/lib/ats-profiles'
import { trapHref, trapTools } from '@/lib/pricing-traps'
import { MetadataRoute } from 'next'
import { latestCheck, resumeTools } from '@/lib/evidence'
import { atsAsOfDate } from '@/lib/ats-profiles'
import { situations } from '@/lib/evidence/recommend'
import { comparePairs } from '@/lib/compare'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://hiring.productions'

  type Entry = {
    path: string
    priority: number
    changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
    /** The real date the page's data was last checked, when it has one. */
    checked?: string
  }

  // Dates are the real evidence check dates, so they only move when the
  // page's numbers do (Bing and ChatGPT search use them to decide what to
  // re-read). Resume tool pages follow the resume evidence; applicant
  // tracking pages follow the ATS scorecard.
  const RESUME = latestCheck()
  const ATS = atsAsOfDate

  // This version charges nothing: the old paid product's pages are
  // retired (see next.config.mjs redirects) and left out of the sitemap.
  const staticPages: Entry[] = [
    { path: '', priority: 1, changeFrequency: 'weekly' },
    { path: '/guides', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/about/stephanie', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/advertiser-disclosure', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/for-vendors', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/front-row', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/front-row/companies', priority: 0.8, changeFrequency: 'monthly' },
  ]

  // tool pages answer the searches people make right before they pay
  // ("is X worth it", "is X free", "X alternatives"), and they change
  // every month with the evidence refresh.
  const reviewPages: Entry[] = [
    { path: '/for-job-seekers', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/for-hiring-teams', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/best-resume-tools', priority: 0.95, changeFrequency: 'monthly', checked: RESUME },
    { path: '/guides/best-ats-for-small-teams', priority: 0.9, changeFrequency: 'monthly', checked: ATS },
    { path: '/applicant-tracking-system-cost', priority: 0.9, changeFrequency: 'monthly', checked: ATS },
    { path: '/guides/best-recruiter-training', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/guides/sourcing-tool-prices', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/how-we-review', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/reviews', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/who-to-follow', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/on-the-rise', priority: 0.8, changeFrequency: 'monthly' },
    // The recommender and the permanent answer pages for common situations
    { path: '/what-should-i-use', priority: 0.95, changeFrequency: 'monthly', checked: RESUME },
    // Free tools for hiring teams, built on published standards (OPM, SHRM, FBI)
    { path: '/interview-scorecard', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/interview-practice', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/hiring-costs', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/is-this-a-real-candidate', priority: 0.9, changeFrequency: 'monthly' },
    // Short lists (no scores yet) and the job seeker scam checklist
    { path: '/guides/hiring-fraud-tools', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/portfolio-sites', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/guides/linkedin-alumni-tool', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/free-job-search', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/how-ats-actually-works', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/professional-value-proposition', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/employer-value-proposition', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/is-this-list-paid-for', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/show-how-you-work', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/pricing-traps', priority: 0.9, changeFrequency: 'monthly', checked: RESUME },
    { path: '/tools', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/build-your-stack', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/build-your-stack/hiring', priority: 0.9, changeFrequency: 'monthly' },
    ...trapTools().map((t) => ({ path: trapHref(t.id), priority: 0.9, changeFrequency: 'monthly' as const, checked: RESUME })),
    { path: '/is-this-a-real-job', priority: 0.9, changeFrequency: 'monthly' },
    ...situations().map((x) => ({ path: `/what-should-i-use/${x.slug}`, priority: 0.85, changeFrequency: 'monthly' as const, checked: RESUME })),
    ...resumeTools().all.map((t) => ({ path: `/reviews/${t.id}`, priority: 0.85, changeFrequency: 'monthly' as const, checked: RESUME })),
    ...atsProfiles().map((p) => ({ path: `/reviews/ats/${p.slug}`, priority: 0.85, changeFrequency: 'monthly' as const, checked: ATS })),
    { path: '/compare', priority: 0.8, changeFrequency: 'monthly' },
    ...comparePairs().map((p) => ({ path: `/compare/${p.slug}`, priority: 0.8, changeFrequency: 'monthly' as const, checked: p.kind === 'resume' ? RESUME : ATS })),
  ]

  const seen = new Set(staticPages.map((p) => p.path))
  const merged = [...staticPages, ...reviewPages.filter((p) => !seen.has(p.path))]

  // Only true dates: stamping every page with the time of the request told
  // Google that all of them changed every time it looked, so it learned to
  // ignore the date. Pages without a data check date get none.
  return merged.map((page) => ({
    url: `${base}${page.path}`,
    ...(page.checked ? { lastModified: page.checked } : {}),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }))
}
