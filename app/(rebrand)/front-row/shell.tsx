import type { ReactNode } from 'react'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteFooter, SiteNav, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { frontRowCss } from './front-row-css'

/** The site around the sign-in screens and each person's own page. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + frontRowCss + '.site-footer{margin-top:0;}' }} />
      <SiteNav />
      <main className="fr">{children}</main>
      <SiteFooter />
    </>
  )
}
