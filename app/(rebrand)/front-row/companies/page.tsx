import type { Metadata } from 'next'
import { siteCss } from '@/app/(rebrand)/_components/site-css'
import { SiteFooter, SiteNav, chromeCss } from '@/app/(rebrand)/_components/site-chrome'
import { keepLast } from '@/lib/site-line'
import { ASKS, FRONT_ROW, FRONT_ROW_PRICE } from '@/lib/front-row-options'
import { frontRowCss } from '../front-row-css'
import { Questions, RUNS_IT, type Question } from '../questions'
import { CompanyForm } from './company-form'
import { Cost } from './cost'

/** /front-row/companies: where a company submits its tool (Stephanie, Dec 31, 2026: "where do companies submit their information for testing"). */
export const metadata: Metadata = {
  alternates: { canonical: '/front-row/companies' },
  title: `Submit Your Hiring Tool to ${FRONT_ROW}`,
  description: `Know what talent leaders want before you spend thousands on development. Five of them demo your hiring tool and answer your 10 questions. Free to submit.`,
}

/** Made up, and the page says so. Don't add names: nobody real said these. */
const SAMPLE = [
  { who: 'Senior recruiting manager, retail', said: 'Yes. No-shows are our biggest problem, and the reminder texts would help.' },
  { who: 'Director of talent acquisition, healthcare', said: 'Maybe. It would need to connect to our applicant tracking system.' },
  { who: 'Director of recruiting, banking', said: 'No. Our current system already schedules interviews.' },
]

const STEPS = [
  { title: <>Submit your&nbsp;tool</>, body: <>Tell us what it does and what you want to&nbsp;learn.</> },
  { title: <>Meet with&nbsp;us</>, body: <>If it&rsquo;s a good fit, we&rsquo;ll discuss how it works on a 30&nbsp;minute&nbsp;call.</> },
  { title: <>Five leaders demo&nbsp;it</>, body: <>We choose leaders who do the kind of hiring your tool is&nbsp;for.</> },
  { title: <>Review the&nbsp;answers</>, body: <>See all 50 side by side, with each leader&rsquo;s name, title and&nbsp;background.</> },
]

const QUESTIONS: Question[] = [
  {
    q: 'How much does it cost?',
    a: <>It&rsquo;s {FRONT_ROW_PRICE} for an hour from each of the five talent leaders and their answers to your 10 questions. Submitting your tool and the 30&nbsp;minute call are free, and you only pay if you decide to go&nbsp;ahead.</>,
  },
  RUNS_IT,
  {
    q: 'Who are the talent leaders?',
    a: <>They lead hiring, with titles like senior recruiting manager, director of talent acquisition and head of talent. You&rsquo;ll see who they are once they agree to demo your&nbsp;tool.</>,
  },
  { q: 'How do we know the feedback is honest?', a: <>Every leader is paid the same amount, whether the feedback is positive or&nbsp;negative.</> },
  { q: 'How can we use the answers?', a: <>You can share them with anyone at your company. You can&rsquo;t use them in your marketing, and we don&rsquo;t publish&nbsp;them.</> },
  {
    q: 'Does this affect our score on Hiring.Productions?',
    a: <>Yes. A company that pays us can&rsquo;t be scored, ranked or recommended on Hiring.Productions during the work or for 12 months&nbsp;after.</>,
  },
  {
    q: 'Can we be listed on Hiring.Productions?',
    a: (
      <>
        Yes, and it&rsquo;s free. Submit your tool on the{' '}
        <a className="fr-tl" href="/for-vendors">
          For vendors
        </a>
        &nbsp;page.
      </>
    ),
  },
]

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: siteCss + chromeCss + frontRowCss }} />
      <SiteNav />
      <main className="fr">
        <section className="fr-hero">
          <div className="wrap fr-cost-wrap">
            <div>
              <h1>Know what talent leaders want before you spend thousands on&nbsp;development.</h1>
              <p className="fr-dek">
                With <b>{FRONT_ROW}</b>, five talent leaders each spend an hour demoing your hiring tool and answering your 10&nbsp;questions. Their feedback could save
                you weeks of&nbsp;work.
              </p>
              <div className="fr-act">
                <a className="btn fr-btn is-white" href="#submit">
                  Submit your&nbsp;tool
                </a>
                <span>Submitting is&nbsp;free.</span>
              </div>
              <p className="fr-door">
                Are you a talent leader? <a href="/front-row">Apply to&nbsp;join</a>
              </p>
            </div>
            <Cost />
          </div>
        </section>

        <section className="wrap fr-sec">
          <h2>How it&nbsp;works</h2>
          <ol className="fr-four">
            {STEPS.map((s, i) => (
              <li key={i}>
                <b aria-hidden="true">{i + 1}</b>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap fr-sec fr-split">
          <div>
            <h2>Sample&nbsp;answers</h2>
            <p className="lead">&ldquo;Would you buy it? Why or why not?&rdquo; asked about an interview scheduling&nbsp;tool</p>
          </div>
          <ul className="fr-sample">
            {SAMPLE.map((s) => (
              <li key={s.who}>
                <p>{keepLast(s.said)}</p>
                <span>{keepLast(s.who)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap fr-sec">
          <h2>10 questions to get you&nbsp;started</h2>
          <p className="lead">Use ours, edit them or write your&nbsp;own.</p>
          <ol className="fr-asks is-ten">
            {ASKS.map((q) => (
              <li key={q}>{keepLast(q)}</li>
            ))}
          </ol>
        </section>

        <section className="wrap fr-sec fr-split">
          <h2>Pricing</h2>
          <div className="fr-price">
            <h3>
              <b>{FRONT_ROW_PRICE}</b> for feedback from five talent&nbsp;leaders
            </h3>
            <ul>
              <li>One hour from each&nbsp;leader</li>
              <li>Written answers to your 10&nbsp;questions</li>
              <li>Each leader&rsquo;s name, title and&nbsp;background</li>
            </ul>
            <a className="btn fr-btn" href="#submit">
              Submit your&nbsp;tool
            </a>
            <p>You only pay if you decide to go ahead after our&nbsp;call.</p>
          </div>
        </section>

        <section className="wrap fr-sec fr-split" id="submit">
          <div>
            <h2>Submit your&nbsp;tool</h2>
            <p className="lead">If your tool is a good fit, we&rsquo;ll email you to set up a 30&nbsp;minute&nbsp;call.</p>
          </div>
          <CompanyForm />
        </section>

        <Questions list={QUESTIONS} />
      </main>
      <SiteFooter />
    </>
  )
}
