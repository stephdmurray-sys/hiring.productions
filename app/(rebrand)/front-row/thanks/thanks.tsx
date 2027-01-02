'use client'

import { useEffect, useState } from 'react'
import { firstName } from '@/lib/front-row-options'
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

  return (
    <section className="fr-thx" data-clarity-mask="true">
      <div className="wrap">
        <div>
          <h1>
            {who.name ? `Thanks, ${firstName(who.name)}.` : 'Thank you.'}
            <br />
            Your application is&nbsp;in.
          </h1>
          <ul>
            <li>
              We&rsquo;ll email our decision to {who.email || 'the email you gave us'}.
            </li>
            <li>
              <b>If you&rsquo;re accepted,</b> we&rsquo;ll contact you when a tool fits your&nbsp;background.
            </li>
          </ul>
          <a className="btn fr-btn is-white" href="https://www.linkedin.com/company/113016216/" target="_blank" rel="noopener noreferrer">
            Follow us on LinkedIn
          </a>
        </div>
        <Pass name={who.name || 'Your name'} sub={who.level || 'Talent leader'} state="In review" blank={!who.name} />
      </div>
    </section>
  )
}
