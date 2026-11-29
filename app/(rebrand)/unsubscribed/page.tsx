import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { ToolHero, toolPageCss } from '@/app/(rebrand)/_components/tool-hero'

/** Where the unsubscribe link in every email lands (Nov 29, 2026). */

export const metadata: Metadata = {
  title: 'Unsubscribed',
  robots: { index: false, follow: false },
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>

export default async function Page({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const invalid = sp.status === 'invalid'
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + toolPageCss }} />
      <SiteNav />
      <ToolHero
        side="seekers"
        crumbs={
          <>
            <a href="/">Home</a> / Unsubscribe
          </>
        }
        title={invalid ? 'That link didn’t work.' : 'You’re unsubscribed.'}
        dek={
          invalid
            ? 'The unsubscribe link looks cut off or changed. Email hello@hiring.productions with the word stop, and Stephanie will take you off the list herself.'
            : 'You won’t get any more emails from hiring.productions. Every free tool still works without an email.'
        }
      />
      <p className="wrap tp-cta">
        <a className="btn btn-indigo" href="/tools">
          See the free tools <span className="arr">&rarr;</span>
        </a>
      </p>
      <div className="sec" />
      <SiteFooter />
    </>
  )
}
