import type { Metadata } from 'next'
import { NextStep } from '@/app/(rebrand)/_components/next-step'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteNav, SiteFooter, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { FollowHeader, WhoToFollow, followCss } from '@/app/(rebrand)/_components/follow'
import { JsonLd, graph, peopleLd } from '@/app/(rebrand)/_components/structured'

export const metadata: Metadata = {
  alternates: { canonical: '/who-to-follow' },
  title: 'Who to Follow in Recruiting: Top Recruiters and Talent Leaders',
  description:
    'Recruiters and talent leaders with big followings, sorted by what they help with, plus podcasts, research and people to follow for your job search.',
}

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + followCss }} />
      <JsonLd data={graph(peopleLd())} />
      <SiteNav active="follow" side="hiring" />
      <FollowHeader />
      <WhoToFollow />
      <NextStep side="both" line="Ready to pick your tools? Answer a few questions and get your best match." button="Help me choose" href="/what-should-i-use#questions" />
      <SiteFooter />
    </>
  )
}
