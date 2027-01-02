import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteFooter, SiteNav, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { FRONT_ROW, MY_PAGE_PATH } from '@/lib/front-row-options'
import { TERMS } from '@/lib/front-row-terms'
import { frontRowCss } from '../front-row-css'
import { TermsList } from '../terms-list'

export const metadata: Metadata = {
  alternates: { canonical: '/front-row/terms' },
  title: `The Terms for ${FRONT_ROW}`,
  description: `What talent leaders agree to when they join ${FRONT_ROW}, in plain words.`,
}

/** Everyone can read the terms before they apply. People agree to them on their own page. */
export default function Page() {
  // Stops the build, so a draft can never go live by accident. The site that's already up stays as it is.
  if (TERMS.draft && process.env.VERCEL_ENV === 'production') throw new Error('The Front Row terms are still a draft (lib/front-row-terms.ts).')
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + frontRowCss }} />
      <SiteNav />
      <main className="fr">
        <section className="wrap fr-sec fr-me-end" style={{ paddingTop: 'clamp(48px,6vw,80px)' }}>
          <h1 className="fr-h1">The terms, in plain&nbsp;words</h1>
          <TermsList />
          <p className="lead" style={{ marginTop: 36 }}>
            <a className="fr-tl" href="/front-row">
              Back to {FRONT_ROW}
            </a>
            . Already applied?{' '}
            <a className="fr-tl" href={MY_PAGE_PATH}>
              Go to your&nbsp;page
            </a>
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
