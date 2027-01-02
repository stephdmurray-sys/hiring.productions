import type { Metadata } from 'next'
import { Shell } from '../shell'
import { previewOnly } from './people'

export const metadata: Metadata = { title: 'The Front Row: Preview', robots: { index: false, follow: false } }

const P = '/front-row/preview'
const STEPS: { title: string; body: string; links: [string, string][] }[] = [
  { title: 'They apply', body: 'The form is the same. The page now says what they’d agree to if they get in.', links: [['See that part of the page', '/front-row#terms'], ['See the thank-you page', `${P}/thanks`]] },
  { title: 'You decide', body: 'Accept, Invite to a call or Decline. Press any of them to see the email before it goes.', links: [['Open the dashboard', `${P}/dashboard`]] },
  { title: 'They sign in', body: 'They type their email and get a link that opens their page. There’s no password.', links: [['See the sign-in page', `${P}/sign-in`], ['See the emails', `${P}/emails`]] },
  {
    title: 'They have their own page',
    body: 'It changes as they go. On the third one you can check the boxes and agree, the way they would.',
    links: [['Waiting for your answer', `${P}/my-page?step=review`], ['Invited to a call', `${P}/my-page?step=call`], ['Accepted, reading the terms', `${P}/my-page?step=terms`], ['Member', `${P}/my-page?step=member`]],
  },
  { title: 'The terms', body: 'A draft, with the three things only you can decide marked in red.', links: [['Read the terms', '/front-row/terms']] },
]
const PROJECT: typeof STEPS = [
  { title: 'The company writes 10 questions', body: 'The page shows $999 flat. The form starts with 10 questions, and they can change any of them.', links: [['See the company page', `${P}/company`]] },
  { title: 'You okay them and pick 5 people', body: 'You only check the questions they changed. Then you pick five people and say yes. They pay before anyone gets asked.', links: [['See your screen', `${P}/questions`]] },
  { title: 'Each leader answers all 10', body: 'They use the tool and answer on one page. It’s an hour in all, and there’s no call.', links: [['See the leader’s page', `${P}/leader`]] },
  { title: 'The company reads all 50 answers', body: 'Every question has the five answers next to each other, without names.', links: [['See the answers', `${P}/answers`]] },
]

const Steps = ({ steps }: { steps: typeof STEPS }) => (
  <div className="fr-rows">
    {steps.map((s) => (
      <div key={s.title}>
        <h3>{s.title}</h3>
        <div>
          <p>{s.body}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
            {s.links.map(([label, href]) => (
              <a key={href} className="btn fr-btn" href={href} style={{ width: 'auto' }}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
)

export default function Page() {
  previewOnly()
  return (
    <Shell>
      <section className="wrap fr-sec fr-me-end" style={{ paddingTop: 'clamp(48px,6vw,80px)' }}>
        <h1 className="fr-h1">The Front Row, step by&nbsp;step</h1>
        <p className="lead">Everyone in here is made up. Nothing you press saves or sends&nbsp;anything.</p>
        <h2 style={{ marginTop: 64 }}>When a company brings a&nbsp;tool</h2>
        <Steps steps={PROJECT} />
        <h2 style={{ marginTop: 88 }}>When a talent leader&nbsp;joins</h2>
        <Steps steps={STEPS} />
      </section>
    </Shell>
  )
}
