import { FRONT_ROW, FRONT_ROW_PRICE } from '@/lib/front-row-options'
import { keepLast } from '@/lib/site-line'
import { Questions, RUNS_IT, type Question } from '../questions'
import { Shell } from '../shell'
import { CompanyForm } from './company-form'
import { Cost } from './cost'

/** Made up, and the page says so. Don't add names: nobody real said these. */
const SAMPLE = [
  { who: 'Senior recruiting manager, retail', said: 'Yes. No-shows are our biggest problem, and the reminder texts would help.' },
  { who: 'Director of talent acquisition, healthcare', said: 'Maybe. It would need to connect to our applicant tracking system.' },
  { who: 'Director of recruiting, banking', said: 'No. Our current system already schedules interviews.' },
]

const STEPS = [
  { title: <>Submit your&nbsp;tool</>, body: <>Choose 10 questions and up to three&nbsp;tasks.</> },
  { title: <>Set up the&nbsp;demo</>, body: <>If it&rsquo;s a good fit, you pay {FRONT_ROW_PRICE} and send us five demo&nbsp;logins.</> },
  { title: <>Five leaders demo&nbsp;it</>, body: <>We choose leaders who do the kind of hiring your tool is&nbsp;for.</> },
  { title: <>Review the&nbsp;answers</>, body: <>See all 50 side by side, with comments on the spots that confused&nbsp;them.</> },
]

const QUESTIONS: Question[] = [
  {
    q: 'How much does it cost?',
    a: <>{FRONT_ROW_PRICE} for all five talent leaders. You won&rsquo;t be charged unless your tool is a good fit and you sign the&nbsp;agreement.</>,
  },
  RUNS_IT,
  { q: 'How long does it take?', a: <>About two weeks from the day you&rsquo;ve paid and the logins&nbsp;work.</> },
  { q: 'What do we need to provide?', a: <>Five logins to a demo account with made-up candidates in it. Please don&rsquo;t include real candidate&nbsp;data.</> },
  {
    q: 'Who are the talent leaders?',
    a: <>They lead hiring, with titles like senior recruiting manager, director of talent acquisition and head of talent. You&rsquo;ll see each person&rsquo;s name, photo, title and background once they agree to demo your&nbsp;tool.</>,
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

      <section className="wrap fr-sec fr-split fr-ask" id="submit">
        <div>
          <h2>Submit your&nbsp;tool</h2>
          <p className="lead">If it&rsquo;s a good fit, we&rsquo;ll email you the agreement and next&nbsp;steps.</p>
        </div>
        <CompanyForm demo={demo} />
      </section>

      <Questions list={QUESTIONS} />
    </Shell>
  )
}
