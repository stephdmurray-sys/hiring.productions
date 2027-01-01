import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteFooter, SiteNav, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { FRONT_ROW, FRONT_ROW_PAY } from '@/lib/front-row-options'
import { ApplyForm } from './apply-form'
import { frontRowCss } from './front-row-css'
import { Pass } from './pass'

/**
 * /front-row: where talent leaders apply (Stephanie, Dec 31, 2026: "set up
 * the page for other talent leaders to join and I'll review their background
 * and determine adding. it needs to feel like an elite program"). Companies
 * submit a tool at /front-row/companies.
 */
export const metadata: Metadata = {
  alternates: { canonical: '/front-row' },
  title: `${FRONT_ROW}: Talent Leaders Get Paid to Try New Hiring Tools`,
  description: `${FRONT_ROW} is a small group of talent leaders who try new hiring tools, say what they really think and get paid. Stephanie Murray picks who gets in. Apply in about five minutes.`,
}

const STEPS = [
  { title: <>A company has a new&nbsp;tool</>, body: <>It pays Stephanie to find out what experienced talent leaders really think of&nbsp;it.</> },
  {
    title: <>You try&nbsp;it</>,
    body: (
      <>
        You use it yourself for about an hour. Then you say what worked, what didn&rsquo;t and whether you&rsquo;d buy it.{' '}
        <b>You get {FRONT_ROW_PAY}, whether you love it or hate&nbsp;it.</b>
      </>
    ),
  },
  { title: <>Stephanie pulls it&nbsp;together</>, body: <>She picks the talent leaders for each tool, adds her own review and gives the company the honest&nbsp;version.</> },
]

const GETTING_IN = [
  { title: <>You apply</>, body: <>It&rsquo;s a short form. You list the tools you know and say why you should be&nbsp;chosen.</> },
  {
    title: <>Stephanie decides</>,
    body: <>She looks at what you&rsquo;ve led, the tools you know and what you wrote. Not everyone gets in, and you&rsquo;ll get an email from her either&nbsp;way.</>,
  },
  {
    title: <>You choose your tools</>,
    body: <>When a company brings a tool that fits your background, you&rsquo;ll see what it is and what&rsquo;s involved. Then you say yes or&nbsp;no.</>,
  },
]

const LOOKING_FOR = [
  { title: <>You&rsquo;ve led hiring</>, body: <>Mostly senior managers and directors to start. If your title is different and you&rsquo;ve run the work, apply&nbsp;anyway.</> },
  { title: <>You know the tools</>, body: <>You&rsquo;ve picked one, rolled one out, or used one long enough to have strong feelings about&nbsp;it.</> },
  { title: <>You&rsquo;ll say it straight</>, body: <>If the tool is confusing, you&rsquo;ll say where you got lost, even when the founder is&nbsp;nice.</> },
  {
    title: <>You&rsquo;re free to do it</>,
    body: <>Your employer is okay with paid outside work, and you don&rsquo;t work for a company that sells hiring&nbsp;tools.</>,
  },
]

const QUESTIONS = [
  {
    q: 'Where does the money come from?',
    a: <>The company pays Stephanie. She pays every talent leader who tries the tool the same amount and keeps the rest for running it and adding her own&nbsp;review.</>,
  },
  { q: 'Does it cost anything to join?', a: <>No. Applying is free and so is being a&nbsp;member.</> },
  { q: 'Do I get paid if I don’t like the tool?', a: <>Yes, and it&rsquo;s the same amount. The company gets your honest notes either&nbsp;way.</> },
  {
    q: 'Who sees my name?',
    a: <>Stephanie does. A company only gets your name, or anything you put on the form, if you say that&rsquo;s&nbsp;okay.</>,
  },
  {
    q: 'What about my employer?',
    a: <>Check before you apply, because some companies don&rsquo;t allow paid outside work. Stephanie will ask you to confirm it in writing before your first&nbsp;tool.</>,
  },
  {
    q: 'Can a company pay to get a better score on hiring.productions?',
    a: <>No. A company that pays can&rsquo;t be scored, ranked or recommended here during the work or for 12 months&nbsp;after.</>,
  },
  { q: 'Stephanie built RepVera and VoiceaRoo. Does that get in the way?', a: <>She&rsquo;s the one exception to the rule about working for a company that sells hiring tools. She doesn&rsquo;t take on companies that compete with either one, so nobody here is asked to review a&nbsp;rival.</> },
]

function Rows({ rows }: { rows: { title: React.ReactNode; body: React.ReactNode }[] }) {
  return (
    <div className="fr-rows">
      {rows.map((r, i) => (
        <div key={i}>
          <h3>{r.title}</h3>
          <p>{r.body}</p>
        </div>
      ))}
    </div>
  )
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
              <h1>Talent leaders get paid to try new hiring tools&nbsp;first.</h1>
              <p className="fr-dek">
                <b>{FRONT_ROW}</b> is a small group of talent leaders. You try a new hiring tool, you say what you really think, and you get paid.
                Stephanie Murray is the first member, and she picks everyone&nbsp;else.
              </p>
              <div className="fr-act">
                <a className="btn fr-btn is-white" href="#apply">
                  Apply as a talent&nbsp;leader
                </a>
                <span>It takes about five&nbsp;minutes.</span>
              </div>
              <p className="fr-door">
                Do you have a hiring tool? <a href="/front-row/companies">Submit it on the company&nbsp;page</a>
              </p>
            </div>
            <Pass name="Stephanie Murray" sub="Talent Advisor" state="First member" photo />
          </div>
        </section>

        <section className="wrap fr-sec">
          <h2>How it&nbsp;works</h2>
          <Rows rows={STEPS} />
        </section>

        <section className="wrap fr-sec">
          <h2>How you get&nbsp;in</h2>
          <Rows rows={GETTING_IN} />
        </section>

        <section className="wrap fr-sec fr-split">
          <div>
            <h2>Who she&rsquo;s looking&nbsp;for</h2>
            <p className="lead">A company has to be able to trust every person in the group, so every person has to meet the same&nbsp;bar.</p>
          </div>
          <Rows rows={LOOKING_FOR} />
        </section>

        <section className="fr-now">
          <div className="wrap">
            <h2>Where it stands&nbsp;today</h2>
            <div>
              <p>This is brand new. Stephanie is the first member, and no company has brought a tool&nbsp;yet.</p>
              <p>
                If she says yes to you, you&rsquo;re on the list she picks from when the first one does. She can&rsquo;t promise you a project or a
                date, and she wants you to know that before you&nbsp;apply.
              </p>
            </div>
          </div>
        </section>

        <section className="wrap fr-sec fr-split">
          <h2>Before you&nbsp;apply</h2>
          <div className="fr-qa">
            {QUESTIONS.map((x, i) => (
              <details key={x.q} open={i === 0}>
                <summary>{x.q}</summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap fr-sec fr-split">
          <h2>Who runs&nbsp;this</h2>
          <p className="fr-who">
            Stephanie Murray is a talent advisor who has spent nearly 20 years in hiring. She was Senior Director of Talent Acquisition at Brightside
            Health, where her team won Talent Strategy of the Year at the 2025 Transform Awards. She also makes hiring.productions and built RepVera. You
            can{' '}
            <a className="fr-tl" href="https://www.linkedin.com/in/stephaniemurray11/" target="_blank" rel="noopener noreferrer">
              find her on&nbsp;LinkedIn
            </a>
            .
          </p>
        </section>

        <section className="wrap fr-sec" id="apply">
          <h2>Apply as a talent&nbsp;leader</h2>
          <p className="lead">
            It takes about five minutes. If you have a hiring tool,{' '}
            <a className="fr-tl" href="/front-row/companies">
              submit it on the company&nbsp;page
            </a>
            .
          </p>
          <ApplyForm />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
