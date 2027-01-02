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
            {who.name ? `Thanks, ${firstName(who.name)}.` : 'Thank you.'} Your application is&nbsp;in.
          </h1>
          <ul>
            <li>
              <b>You&rsquo;ll hear back.</b> The answer comes to {who.email || 'the email you gave'}, whether it&rsquo;s a yes or a&nbsp;no.
            </li>
            <li>
              <b>If it&rsquo;s a yes,</b> your purple pass comes in the email and you&rsquo;re on the list we pick from when a company brings a tool. None has&nbsp;yet.
            </li>
            <li>
              <b>While you wait,</b> check what your employer says about paid outside work if you weren&rsquo;t&nbsp;sure.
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
