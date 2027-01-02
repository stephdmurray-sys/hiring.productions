'use client'

import { useEffect, useState } from 'react'
import { SIGN_IN_PATH, firstName } from '@/lib/front-row-options'
import { Pass } from '../pass'

/** What the form left in this tab. Without it (a shared link, a new tab), the page says the same thing without a name. */
export function Thanks() {
  const [who, setWho] = useState({ name: '', level: '', email: '' })

  useEffect(() => {
    try {
      const o = JSON.parse(sessionStorage.getItem('front-row') ?? '{}') as Record<string, unknown>
      const s = (v: unknown) => (typeof v === 'string' ? v : '')
      setWho({ name: s(o.name), level: s(o.level), email: s(o.email) })
    } catch {
      // Keep the plain version.
    }
  }, [])

  return <ThanksView {...who} />
}

export function ThanksView({ name, level, email, signIn = SIGN_IN_PATH }: { name: string; level: string; email: string; signIn?: string }) {
  return (
    <section className="fr-thx" data-clarity-mask="true">
      <div className="wrap">
        <div>
          <h1>
            {name ? `Thanks, ${firstName(name)}.` : 'Thank you.'}
            <br />
            Your application is&nbsp;in.
          </h1>
          <ul>
            <li>
              <b>You&rsquo;ll get an answer either way.</b> It comes to {email || 'the email you gave'}. You might be invited to a 15 minute call&nbsp;first.
            </li>
            <li>
              <b>If it&rsquo;s a yes,</b> your pass turns purple. You read and agree to the terms on your own page, and then you&rsquo;re a&nbsp;member.
            </li>
            <li>
              <b>Want to check on it?</b> <a href={signIn}>Sign in to your page</a> any time with the email you applied&nbsp;with.
            </li>
          </ul>
          <a className="btn fr-btn is-white" href="https://www.linkedin.com/in/stephaniemurray11/" target="_blank" rel="noopener noreferrer">
            Follow Stephanie on LinkedIn
          </a>
        </div>
        <Pass name={name || 'Your name'} sub={level || 'Talent leader'} state="In review" blank={!name} />
      </div>
    </section>
  )
}
