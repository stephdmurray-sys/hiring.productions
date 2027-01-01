import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteFooter, SiteNav, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { FRONT_ROW } from '@/lib/front-row-options'
import { frontRowCss } from '../front-row-css'
import { Thanks } from './thanks'

export const metadata: Metadata = {
  title: `${FRONT_ROW}: Stephanie Has Your Application`,
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + frontRowCss + '.site-footer{margin-top:0;}' }} />
      <SiteNav />
      <main className="fr">
        <Thanks />
      </main>
      <SiteFooter />
    </>
  )
}
