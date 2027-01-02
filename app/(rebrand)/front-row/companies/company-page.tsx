import { FRONT_ROW, FRONT_ROW_PRICE } from '@/lib/front-row-options'
import { Shell } from '../shell'
import { CompanyForm } from './company-form'

const STEPS = [
  {
    title: <>You write the&nbsp;questions</>,
    body: <>Start with our 10 and change any of them. You can also add up to three things you want people to try. If your tool&rsquo;s a fit, we&rsquo;ll email you the final questions, a one page agreement and an invoice. You pay before we ask any&nbsp;leaders.</>,
  },
  {
    title: <>Five leaders answer&nbsp;them</>,
    body: <>You send five logins with made-up candidates in them. Each leader looks around for 10 minutes first, so you find out what it&rsquo;s like to see your tool for the first time. They try what you asked, leave comments on the spots that confuse them and answer your&nbsp;questions.</>,
  },
  { title: <>You read every&nbsp;answer</>, body: <>You open one private page with all 50 answers, their comments and who wrote each&nbsp;one. Plan on about two weeks from the day you&rsquo;ve paid and the logins&nbsp;work.</> },
]

/** /front-row/companies. The preview shows the same page with a form that saves nothing. */
export function CompanyPage({ demo = false }: { demo?: boolean }) {
  return (
    <Shell>
      <section className="fr-hero">
        <div className="wrap">
          <div>
            <h1>Ask five talent leaders 10 questions about your hiring&nbsp;tool.</h1>
            <p className="fr-dek">
              You decide what you want to find out. Five people from <b>{FRONT_ROW}</b>, run by Hiring.Productions, each spend an hour using your tool and answering every question you&nbsp;wrote.
            </p>
            <div className="fr-act">
              <a className="btn fr-btn is-white" href="#submit">
                Write your&nbsp;questions
              </a>
              <span>You only pay if it&rsquo;s a fit and you say&nbsp;yes.</span>
            </div>
            <p className="fr-door">
              Are you a talent leader? <a href="/front-row">Apply to join&nbsp;instead</a>
            </p>
          </div>
          <div>
            <p className="fr-price">
              <b>{FRONT_ROW_PRICE}</b> flat, and it&nbsp;includes:
            </p>
            <ul className="fr-gets">
              <li>
                <b>Your 10 questions</b>Use ours, change them or write your&nbsp;own.
              </li>
              <li>
                <b>Five talent leaders</b>We pick people who do the kind of hiring your tool is for, and you find out who they&nbsp;are.
              </li>
              <li>
                <b>All 50 answers</b>You see them side by side, in their own&nbsp;words.
              </li>
              <li>
                <b>Comments on your screens</b>When something confuses them, they click on it and say why, so you see the exact&nbsp;spot.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap fr-sec">
        <h2>How it&nbsp;works</h2>
        <div className="fr-rows">
          {STEPS.map((s, i) => (
            <div key={i}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap fr-sec fr-split fr-me-end fr-ask" id="submit">
        <div>
          <h2>Write your 10&nbsp;questions</h2>
          <p className="lead">Tell us about your tool, and we&rsquo;ll email you to say if it&rsquo;s a&nbsp;fit.</p>
          <p style={{ marginTop: 16 }}>
            The Front Row is part of Hiring.Productions. Its founder, Stephanie Murray, also built RepVera, so we don&rsquo;t take on companies that compete
            with&nbsp;RepVera.
          </p>
        </div>
        <CompanyForm demo={demo} />
        <div className="fr-know">
          <p>
            <b>You know who they are.</b> Once a leader says yes to your tool, you see their name, photo, title and&nbsp;background.
          </p>
          <p>
            <b>You get all five.</b> If a leader can&rsquo;t finish, we ask someone else. If we can&rsquo;t find anyone, you get $200 back for each person we&rsquo;re&nbsp;short.
          </p>
          <p>
            <b>It&rsquo;s brand new.</b> We&rsquo;re choosing the first members now, and no company has brought a tool&nbsp;yet.
          </p>
          <p>
            <b>It&rsquo;s honest.</b> Everyone gets paid the same amount whether they love your tool or hate&nbsp;it.
          </p>
          <p>
            <b>It stays private.</b> The answers and comments are for people at your company, and you can&rsquo;t use them or anyone&rsquo;s name in your marketing. The leaders agree to keep what they see private&nbsp;too. Nothing gets posted on this&nbsp;site.
          </p>
          <p>
            <b>It doesn&rsquo;t buy a score.</b> A company that pays can&rsquo;t be scored, ranked or recommended on Hiring.Productions during the work
            or for 12 months&nbsp;after.
          </p>
          <p>
            <b>Do you only want to be listed?</b> That&rsquo;s free, and it&rsquo;s on the{' '}
            <a className="fr-tl" href="/for-vendors">
              For vendors
            </a>
            &nbsp;page.
          </p>
        </div>
      </section>
    </Shell>
  )
}
