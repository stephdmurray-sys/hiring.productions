'use client'

import { useState, type FormEvent } from 'react'
import { OWNERSHIP_DISCLOSURE } from '@/lib/repvera'

/**
 * The monthly email signup (The Call Sheet). Posts to the site's lead
 * endpoint with its own source, so the welcome email matches what the
 * visitor signed up for. The optional side picker ("I'm looking" or
 * "I'm hiring") goes along as `audience`, so the welcome and each issue
 * lead with the part for their side.
 *
 * `page`: a signup for changes to one page, not the monthly email (the button
 * and the fine print say so, and it has no side picker).
 * `side`: preset the picker on pages that are already for one side.
 */
export function EvidenceSignup({
  source = 'evidence_report',
  page = false,
  side: preset,
}: {
  source?: string
  page?: boolean
  side?: 'candidate' | 'hiring'
}) {
  const [email, setEmail] = useState('')
  const [side, setSide] = useState<'candidate' | 'hiring' | ''>(preset ?? '')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const id = `signup-${source}`

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (state === 'sending') return
    setState('sending')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source, ...(side ? { audience: side } : {}) }),
      })
      setState(res.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <p className="signup-done" role="status">
        {page
          ? 'You’re on the list. You’ll hear from us when this page changes.'
          : 'You’re on the list. Your welcome email is on its way, and the next issue lands the first week of the month.'}
      </p>
    )
  }

  return (
    <form className="signup" onSubmit={submit}>
      {!page && (
        <fieldset className="signup-side">
          <legend>Which side are you on? (optional)</legend>
          <label>
            <input type="radio" name={`${id}-side`} value="candidate" checked={side === 'candidate'} onChange={() => setSide('candidate')} />
            <span>I&rsquo;m looking for work</span>
          </label>
          <label>
            <input type="radio" name={`${id}-side`} value="hiring" checked={side === 'hiring'} onChange={() => setSide('hiring')} />
            <span>I&rsquo;m hiring</span>
          </label>
        </fieldset>
      )}
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <input
        id={id}
        type="email"
        required
        autoComplete="email"
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" className="btn" disabled={state === 'sending'}>
        {state === 'sending' ? 'Adding you…' : page ? 'Email me when it changes' : 'Send me the monthly email'}
      </button>
      {state === 'error' && (
        <p className="signup-error" role="alert">
          That didn&rsquo;t go through. Check the address and try again.
        </p>
      )}
      <p className="signup-fine">
        {page
          ? 'Only when this page changes.'
          : 'One email a month: what changed in the tools, and one thing to try for your side.'}{' '}
        {OWNERSHIP_DISCLOSURE} Unsubscribe in one click. <a href="/privacy">Privacy</a>
      </p>
    </form>
  )
}
