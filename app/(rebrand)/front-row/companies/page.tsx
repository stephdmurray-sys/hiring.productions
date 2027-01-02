import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteFooter, SiteNav, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { FRONT_ROW } from '@/lib/front-row-options'
import { frontRowCss } from '../front-row-css'
import { CompanyForm } from './company-form'

/** /front-row/companies: where a company submits its tool (Stephanie, Dec 31, 2026: "where do companies submit their information for testing"). */
export const metadata: Metadata = {
  alternates: { canonical: '/front-row/companies' },
  title: `Submit Your Hiring Tool to ${FRONT_ROW}`,
  description: `Experienced talent leaders use your hiring tool for about an hour, then tell you what worked, what didn’t and whether they’d buy it. Free to submit.`,
}

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + frontRowCss }} />
      <SiteNav />
      <main className="fr">
        <section className="fr-hero">
          <div className="wrap">
            <div>
              <h1>Find out what talent leaders really think of your hiring&nbsp;tool.</h1>
              <p className="fr-dek">
                Submit your tool to <b>{FRONT_ROW}</b>, run by Hiring.Productions. Experienced talent leaders use it for about an hour, then tell you what worked, what didn&rsquo;t
                and whether they&rsquo;d buy&nbsp;it.
              </p>
              <div className="fr-act">
                <a className="btn fr-btn is-white" href="#submit">
                  Submit your&nbsp;tool
                </a>
                <span>It&rsquo;s free to submit. You&rsquo;ll see the price before you commit to&nbsp;anything.</span>
              </div>
              <p className="fr-door">
                Are you a talent leader? <a href="/front-row">Apply to join&nbsp;instead</a>
              </p>
            </div>
            <ul className="fr-gets">
              <li>
                <b>The right people</b>We pick talent leaders who do the kind of hiring your tool is&nbsp;for.
              </li>
              <li>
                <b>Their honest notes</b>They get paid the same amount whether they love it or hate&nbsp;it.
              </li>
              <li>
                <b>Where they got stuck</b>You hear what confused them and what would stop them from buying&nbsp;it.
              </li>
            </ul>
          </div>
        </section>

        <section className="wrap fr-sec fr-split" id="submit">
          <div>
            <h2>Submit your&nbsp;tool</h2>
            <p className="lead">We&rsquo;ll email you to say if it&rsquo;s a fit and what it&nbsp;costs.</p>
            <div className="fr-know">
              <p>
                <b>It&rsquo;s brand new.</b> We&rsquo;re choosing the first members now, and no company has brought a tool&nbsp;yet.
              </p>
              <p>
                <b>It stays private.</b> The notes go to you, with each leader&rsquo;s name and background. Nothing gets posted on Hiring.Productions.
              </p>
              <p>
                <b>It doesn&rsquo;t buy a score.</b> A company that pays can&rsquo;t be scored, ranked or recommended on Hiring.Productions during the work
                or for 12 months&nbsp;after.
              </p>
              <p>
                <b>Who runs it?</b> The Front Row is part of Hiring.Productions. Its founder, Stephanie Murray, also built RepVera, so we don&rsquo;t take on
                companies that compete with&nbsp;RepVera.
              </p>
              <p>
                <b>Do you only want to be listed?</b> That&rsquo;s free, and it&rsquo;s on the{' '}
                <a className="fr-tl" href="/for-vendors">
                  For vendors
                </a>
                &nbsp;page.
              </p>
            </div>
          </div>
          <CompanyForm />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
