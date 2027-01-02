import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteFooter, SiteNav, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { keepLast } from '@/lib/site-line'
import { ASKS, FRONT_ROW, SIGN_IN_PATH, TERMS_PATH } from '@/lib/front-row-options'
import { ApplyForm } from './apply-form'
import { frontRowCss } from './front-row-css'
import { Questions, RUNS_IT, type Question } from './questions'
import { Theater, theaterCss } from './theater'

/**
 * /front-row: where talent leaders apply (Stephanie, Dec 31, 2026: "set up
 * the page for other talent leaders to join and I'll review their background
 * and determine adding. it needs to feel like an elite program"). Companies
 * submit a tool at /front-row/companies.
 */
export const metadata: Metadata = {
  alternates: { canonical: '/front-row' },
  title: `${FRONT_ROW}: Talent Leaders Get Paid to Demo Hiring Tools`,
  description: `${FRONT_ROW} pays experienced talent leaders to demo hiring tools and give companies their feedback. Each demo takes about an hour. Apply in about five minutes.`,
}

/** The hour. A wider block takes longer. */
const HOUR = [
  { time: '15 min', title: <>Explore the&nbsp;tool</>, body: <>Get set up on your personal computer and look&nbsp;around.</> },
  { time: '25 min', title: <>Complete a few&nbsp;tasks</>, body: <>Like scheduling an interview or finding a&nbsp;candidate.</> },
  { time: '20 min', title: <>Answer 10&nbsp;questions</>, body: <>The company chooses the&nbsp;questions.</> },
  { time: 'Done', title: <>Get&nbsp;paid</>, body: <>You&rsquo;ll see the amount before you&nbsp;agree.</> },
]

const WHO = [
  {
    title: <>Hiring experience</>,
    body: <>You&rsquo;ve led hiring as a manager, director or head of&nbsp;talent.</>,
  },
  { title: <>Experience with hiring tools</>, body: <>You&rsquo;ve chosen them or used them with your&nbsp;team.</> },
  { title: <>Direct feedback</>, body: <>You can explain what works and what&nbsp;doesn&rsquo;t.</> },
]

const QUESTIONS: Question[] = [
  {
    q: 'How do I get paid?',
    a: <>Companies pay us. We pay everyone who demos the same tool the same amount and keep the&nbsp;rest.</>,
  },
  RUNS_IT,
  { q: 'How often will I be asked to demo a tool?', a: <>It depends on which tools fit your background. You can accept or decline each&nbsp;one.</> },
  {
    q: 'Who sees my name?',
    a: <>Only companies whose tools you agree to demo. They see your name, photo, title and background with your answers and comments, and they can&rsquo;t use them in their marketing. You&rsquo;ll know which company it is before you&nbsp;agree.</>,
  },
  {
    q: 'Do I need my employer’s approval?',
    a: <>Yes, if you&rsquo;re employed. You&rsquo;ll confirm it when you agree to the&nbsp;terms.</>,
  },
  {
    q: 'What are the terms?',
    a: (
      <>
        You agree to them if you&rsquo;re accepted. You can{' '}
        <a className="fr-tl" href={TERMS_PATH}>
          read them&nbsp;now
        </a>
        .
      </>
    ),
  },
  {
    q: 'Can I join if I work for a company that sells hiring tools?',
    a: <>No, and that includes advising or owning part of&nbsp;one.</>,
  },
]

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + frontRowCss + theaterCss }} />
      <SiteNav />
      <main className="fr">
        <section className="fr-hero">
          <Theater>
            <h1>Talent leaders get paid to demo new hiring&nbsp;tools.</h1>
            <p className="fr-dek">
              Join <b>{FRONT_ROW}</b> and give companies your feedback on their&nbsp;tools.
            </p>
            <a className="btn fr-btn" href="#apply">
              Apply as a talent&nbsp;leader
            </a>
            <p className="fr-door">
              Do you have a hiring tool? <a href="/front-row/companies">Submit it&nbsp;here</a>
              <br />
              Already applied? <a href={SIGN_IN_PATH}>Sign in to your&nbsp;page</a>
            </p>
          </Theater>
        </section>

        <section className="wrap fr-sec">
          <h2>How it&nbsp;works</h2>
          <ol className="fr-hour">
            {HOUR.map((h) => (
              <li key={h.time}>
                <span>{h.time}</span>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="fr-now">
          <div className="wrap">
            <h2>Get paid for what you&nbsp;know</h2>
            {/* Stephanie's own words, Jan 1, 2027. */}
            <p>
              Companies bring us their hiring tools. You spend an hour demoing one, sharing what works, what needs improvement and your honest review for their
              continued&nbsp;improvement.
            </p>
          </div>
        </section>

        <section className="wrap fr-sec fr-split">
          <div>
            <h2>Questions you might&nbsp;answer</h2>
            <p className="lead">Think about all kinds of hiring teams, not only your&nbsp;own.</p>
          </div>
          <ul className="fr-asks">
            {[0, 2, 6, 7, 9].map((n) => (
              <li key={n}>{keepLast(ASKS[n])}</li>
            ))}
          </ul>
        </section>

        <section className="wrap fr-sec fr-split">
          <h2>Who we&rsquo;re looking&nbsp;for</h2>
          <div className="fr-rows">
            {WHO.map((r, i) => (
              <div key={i}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap fr-sec" id="apply">
          <h2>Apply as a talent&nbsp;leader</h2>
          <p className="lead">
            It takes about five minutes. We&rsquo;ll email you a decision and may invite you to a 15&nbsp;minute&nbsp;call&nbsp;first.
          </p>
          <ApplyForm />
        </section>

        <Questions list={QUESTIONS} />
      </main>
      <SiteFooter />
    </>
  )
}
