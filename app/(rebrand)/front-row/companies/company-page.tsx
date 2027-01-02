import { FRONT_ROW, FRONT_ROW_PRICE } from '@/lib/front-row-options'
import { Questions, RUNS_IT, type Question } from '../questions'
import { Shell } from '../shell'
import { CompanyForm } from './company-form'
import { Cost } from './cost'

const STEPS = [
  { title: <>Submit your&nbsp;tool</>, body: <>Choose 10 questions and up to three&nbsp;tasks.</> },
  { title: <>Meet with&nbsp;us</>, body: <>If it&rsquo;s a good fit, we&rsquo;ll discuss how it works on a 30&nbsp;minute&nbsp;call.</> },
  { title: <>Five leaders demo&nbsp;it</>, body: <>You pay, send five demo logins, and they each answer your&nbsp;questions.</> },
  { title: <>Review the&nbsp;answers</>, body: <>See all 50 side by side, with comments on the spots that confused&nbsp;them.</> },
]

const QUESTIONS: Question[] = [
  {
    q: 'How much does it cost?',
    a: <>It&rsquo;s {FRONT_ROW_PRICE} for all five talent leaders. Submitting your tool and the 30&nbsp;minute call are free, and you only pay if you sign the&nbsp;agreement.</>,
  },
  RUNS_IT,
  { q: 'How long does it take?', a: <>About two weeks from the day you&rsquo;ve paid and the logins&nbsp;work.</> },
  { q: 'What do we need to provide?', a: <>Five logins to a demo account with made-up candidates in it. Please don&rsquo;t include real candidate&nbsp;data.</> },
  {
    q: 'Who are the talent leaders?',
    a: <>They lead hiring, with titles like senior recruiting manager, director of talent acquisition and head of talent. We choose leaders who do the kind of hiring your tool is for, and they answer for all kinds of hiring teams, not only their&nbsp;own. You&rsquo;ll see each person&rsquo;s name, photo, title and background once they agree to demo your&nbsp;tool.</>,
  },
  { q: 'What if a leader can’t finish?', a: <>We&rsquo;ll ask someone else. If we can&rsquo;t find anyone, you get $200 back for each person we&rsquo;re&nbsp;short.</> },
  { q: 'How do we know the feedback is honest?', a: <>Every leader is paid the same amount, whether the feedback is positive or&nbsp;negative.</> },
  {
    q: 'How can we use the answers?',
    a: <>You can share the answers and comments with anyone at your company. You can&rsquo;t use them in your marketing, and we don&rsquo;t publish&nbsp;them.</>,
  },
  { q: 'Will our tool stay private?', a: <>Yes. The leaders agree to keep what they see&nbsp;private.</> },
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

/** /front-row/companies. The preview shows the same page with a form that saves nothing. */
export function CompanyPage({ demo = false }: { demo?: boolean }) {
  return (
    <Shell>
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
        <h2>Pricing</h2>
        <div className="fr-price">
          <h3>
            <b>{FRONT_ROW_PRICE}</b> for feedback from five talent&nbsp;leaders
          </h3>
          <ul>
            <li>One hour from each&nbsp;leader</li>
            <li>Written answers to your 10&nbsp;questions</li>
            <li>Comments on the spots that confused&nbsp;them</li>
            <li>Each leader&rsquo;s name, title and&nbsp;background</li>
          </ul>
          <a className="btn fr-btn" href="#submit">
            Submit your&nbsp;tool
          </a>
          <p>You only pay if you decide to go ahead after our&nbsp;call.</p>
        </div>
      </section>

      <section className="wrap fr-sec fr-split fr-ask" id="submit">
        <div>
          <h2>Submit your&nbsp;tool</h2>
          <p className="lead">If your tool is a good fit, we&rsquo;ll email you to set up a 30&nbsp;minute&nbsp;call.</p>
        </div>
        <CompanyForm demo={demo} />
      </section>

      <Questions list={QUESTIONS} />
    </Shell>
  )
}
