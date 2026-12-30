'use client'

import { useState, type FormEvent } from 'react'
import { OWNERSHIP_DISCLOSURE } from '@/lib/repvera'
import { GOP_LINKEDIN_URL, GOP_SOURCE } from '@/lib/good-on-paper'

/**
 * The site's email sign-up. By default it signs people up for Good on Paper,
 * Stephanie's newsletter (Dec 30, 2026): email only, then a "Subscribe on
 * LinkedIn too" button, because LinkedIn never shares subscriber emails and
 * LinkedIn subscribers follow her.
 *
 * `page`: a note when one page changes instead (the button and the fine print say so).
 */
export function EvidenceSignup({ source, page = false }: { source?: string; page?: boolean }) {
  const src = source ?? (page ? 'page_update' : GOP_SOURCE)
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (state === 'sending') return
    setState('sending')
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: src,
          extras: { page: typeof window !== 'undefined' ? window.location.pathname : '' },
        }),
      })
      setState(res.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    if (page) {
      return (
        <p className="signup-done" role="status">
          You&rsquo;re on the list. You&rsquo;ll hear from us when this page changes.
        </p>
      )
    }
    return (
      <div className="signup-after" role="status">
        <p className="signup-done">You&rsquo;re in. Your welcome email is on its&nbsp;way.</p>
        <p className="signup-li-line">Read it on LinkedIn too? Subscribing there means you&rsquo;ll also follow&nbsp;me.</p>
        <a className="btn btn-li" href={GOP_LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
          Subscribe on LinkedIn too
          <span className="sr-only"> (opens LinkedIn in a new tab)</span>
        </a>
      </div>
    )
  }

  return (
    <form className="signup" onSubmit={submit}>
      <label htmlFor={`signup-${src}`} className="sr-only">
        Email address
      </label>
      <input
        id={`signup-${src}`}
        type="email"
        required
        autoComplete="email"
        placeholder="you@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit" className="btn" disabled={state === 'sending'}>
        {state === 'sending' ? 'Adding you…' : page ? 'Email me when it changes' : 'Send me Good on Paper'}
      </button>
      {state === 'error' && (
        <p className="signup-error" role="alert">
          That didn&rsquo;t go through. Check the address and try again.
        </p>
      )}
      <p className="signup-fine">
        {page ? 'Only when this page changes.' : 'Every other week, from Stephanie.'} {OWNERSHIP_DISCLOSURE} Unsubscribe in one{'\u00a0'}click.{'\u00a0'}
        <a href="/privacy">Privacy</a>
      </p>
    </form>
  )
}
