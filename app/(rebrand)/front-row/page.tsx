import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteFooter, SiteNav, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { FRONT_ROW, SIGN_IN_PATH, TERMS_PATH } from '@/lib/front-row-options'
import { TERMS_SHORT } from '@/lib/front-row-terms'
import { ApplyForm } from './apply-form'
import { frontRowCss } from './front-row-css'
import { Theater, theaterCss } from './theater'

/**
 * /front-row: where talent leaders apply (Stephanie, Dec 31, 2026: "set up
 * the page for other talent leaders to join and I'll review their background
 * and determine adding. it needs to feel like an elite program"). Companies
 * submit a tool at /front-row/companies.
 */
export const metadata: Metadata = {
  alternates: { canonical: '/front-row' },
  title: `${FRONT_ROW}: Talent Leaders Get Paid to Try New Hiring Tools`,
  description: `${FRONT_ROW} is a small group of talent leaders who try new hiring tools, say what they really think and get paid. Not everyone gets in. Apply in about five minutes.`,
}

const STEPS = [
  { title: <>A company has a new&nbsp;tool</>, body: <>It pays Hiring.Productions to find out what experienced talent leaders really think of&nbsp;it.</> },
  {
    title: <>You try&nbsp;it</>,
    body: (
      <>
        You use it yourself, then answer 10 questions the company wrote. It&rsquo;s about an hour in&nbsp;all.{' '}
        <b>You get paid the same amount whether you love it or hate&nbsp;it.</b>
      </>
    ),
  },
  { title: <>The company sees every&nbsp;answer</>, body: <>We pick five talent leaders for each tool. All of the answers go on one page, side by side, with your name on&nbsp;yours.</> },
]

const GETTING_IN = [
  { title: <>You apply</>, body: <>It&rsquo;s a short form. You list the tools you know and say why you should be&nbsp;chosen.</> },
  {
    title: <>We decide</>,
    body: <>We look at what you&rsquo;ve led, the tools you know and what you wrote. We may invite you to a 15 minute call first. Not everyone gets in, and you&rsquo;ll get an email either&nbsp;way.</>,
  },
  {
    title: <>You get your own page</>,
    body: <>You open it with a link we email you, so there&rsquo;s no password. Read the terms there and agree to them, and you&rsquo;re a&nbsp;member.</>,
  },
  {
    title: <>You choose your tools</>,
    body: <>When a company brings a tool that fits your background, you&rsquo;ll see what it is and what&rsquo;s involved. Then you say yes or&nbsp;no.</>,
  },
]

const LOOKING_FOR = [
  { title: <>You&rsquo;ve led hiring</>, body: <>Mostly senior managers and directors to start. If your title is different and you&rsquo;ve run the work, apply&nbsp;anyway.</> },
  { title: <>You know the tools</>, body: <>You&rsquo;ve picked one, rolled one out, or used one long enough to have strong feelings about&nbsp;it.</> },
  { title: <>You&rsquo;ll say it straight</>, body: <>If the tool is confusing, you&rsquo;ll say where you got lost, even when the person who built it is&nbsp;nice.</> },
  {
    title: <>You&rsquo;re free to do it</>,
    body: <>Your employer is okay with paid outside work, and you don&rsquo;t work for a company that sells hiring&nbsp;tools.</>,
  },
]

const QUESTIONS = [
  {
    q: 'Where does the money come from?',
    a: <>The company pays Hiring.Productions. Every talent leader who tries the tool gets the same amount, and we keep the rest for running The Front&nbsp;Row.</>,
  },
  { q: 'Does it cost anything to join?', a: <>No. Applying is free and so is being a&nbsp;member.</> },
  { q: 'Do I get paid if I don’t like the tool?', a: <>Yes, and it&rsquo;s the same amount. The company hears what you really thought either&nbsp;way.</> },
  {
    q: 'Who sees my name?',
    a: <>We do, and so does a company once you say yes to its tool. It sees your name, photo, title and a few lines about your background with your answers. You&rsquo;ll know which company it is first, so you can pass before it knows who you&nbsp;are.</>,
  },
  {
    q: 'What about my employer?',
    a: <>Check before you apply, because some companies don&rsquo;t allow paid outside work. If you get in, you&rsquo;ll confirm it when you agree to the&nbsp;terms.</>,
  },
  {
    q: 'Can a company pay to get a better score here?',
    a: <>No. A company that pays can&rsquo;t be scored, ranked or recommended on Hiring.Productions during the work or for 12 months&nbsp;after.</>,
  },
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
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + frontRowCss + theaterCss }} />
      <SiteNav />
      <main className="fr">
        <section className="fr-hero">
          <Theater>
            <h1>Talent leaders get paid to try new hiring tools&nbsp;first.</h1>
            <p className="fr-dek">
              <b>{FRONT_ROW}</b> is a small group of talent leaders, run by Hiring.Productions. You try a new hiring tool, you say what you really
              think, and you get&nbsp;paid.
            </p>
            <a className="btn fr-btn" href="#apply">
              Apply as a talent&nbsp;leader
            </a>
            <p className="fr-door">
              It takes about five minutes. Do you have a hiring tool? <a href="/front-row/companies">Submit it on the company&nbsp;page</a>
              <br />
              Already applied? <a href={SIGN_IN_PATH}>Sign in to your&nbsp;page</a>
            </p>
          </Theater>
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
            <h2>Who we&rsquo;re looking&nbsp;for</h2>
            <p className="lead">A company has to be able to trust every person in the group, so every person has to meet the same&nbsp;bar.</p>
          </div>
          <Rows rows={LOOKING_FOR} />
        </section>

        <section className="fr-now">
          <div className="wrap">
            <h2>Where it stands&nbsp;today</h2>
            <div>
              <p>This is brand new, and no company has brought a tool&nbsp;yet.</p>
              <p>
                If you get in, you&rsquo;re on the list we pick from when the first one does. We can&rsquo;t promise you a project or a date, and
                we want you to know that before you&nbsp;apply.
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

        <section className="wrap fr-sec fr-split" id="terms">
          <div>
            <h2>What you&rsquo;d agree&nbsp;to</h2>
            <p className="lead">You&rsquo;re not agreeing to anything when you apply. If you get in, these are the terms in&nbsp;short.</p>
          </div>
          <div>
            <ul className="fr-sum">
              {TERMS_SHORT.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p>
              <a className="fr-tl" href={TERMS_PATH}>
                Read the full&nbsp;terms
              </a>
            </p>
          </div>
        </section>

        <section className="wrap fr-sec fr-split">
          <h2>Who runs&nbsp;this</h2>
          <p className="fr-who">
            The Front Row is part of Hiring.Productions. Its founder, Stephanie Murray, also built RepVera, so we don&rsquo;t take on companies that compete
            with RepVera, and you&rsquo;d never be asked to review a&nbsp;rival.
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
