import { leaderEmail, signInEmail } from '@/lib/front-row-email'
import { Shell } from '../../shell'
import { MailFrame } from '../mail-frame'
import { MAYA, previewOnly } from '../people'

export const metadata = { title: 'Email preview', robots: { index: false, follow: false } }

export default function Page() {
  previewOnly()
  const mails: [string, { html: string }][] = [
    ['The invite to a call', leaderEmail('call', MAYA, '', 'https://example.com/15-minute-call')],
    ['The yes', leaderEmail('yes', MAYA, '')],
    ['The no', leaderEmail('no', MAYA, '')],
    ['The sign-in link', signInEmail('https://example.com/sign-in-link')],
  ]
  return (
    <Shell>
      <section className="wrap fr-sec fr-me-end" style={{ paddingTop: 'clamp(48px,6vw,80px)' }}>
        <h1 className="fr-h1">The&nbsp;emails</h1>
        <p className="lead">These are examples to a made-up person. The buttons in them don&rsquo;t go&nbsp;anywhere.</p>
        {mails.map(([title, mail]) => (
          <div key={title} style={{ marginTop: 56, maxWidth: 680 }}>
            <h2 style={{ marginBottom: 20 }}>{title}</h2>
            <MailFrame title={title} html={mail.html} />
          </div>
        ))}
      </section>
    </Shell>
  )
}
