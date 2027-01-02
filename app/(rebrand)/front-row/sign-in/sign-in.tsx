'use client'

import { useState, type FormEvent } from 'react'
import { isEmail } from '@/lib/front-row-options'
import { Field, errorProps, sendForm } from '../field'
import { Pass } from '../pass'

/**
 * Sign-in, step one: type the email you applied with, get a link. What it
 * says afterwards is the same for every address, so nobody can use this page
 * to find out who applied.
 */
export function SignIn({ send = (email: string) => sendForm('/api/front-row/sign-in', { email }) }: { send?: (email: string) => Promise<string> }) {
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (sending) return
    if (!isEmail(email.trim())) {
      setError('Type your full email address.')
      document.getElementById('fr-email')?.focus()
      return
    }
    setSending(true)
    const why = await send(email.trim())
    setError(why)
    setSent(!why)
    setSending(false)
  }

  return (
    <section className="fr-thx" data-clarity-mask="true">
      <div className="wrap">
        {sent ? (
          <div>
            <h1 role="status">Check your&nbsp;email.</h1>
            <p className="fr-dek">
              If <b>{email.trim()}</b> has a page here, a link that opens it is on its way. It works once, for 15&nbsp;minutes.
            </p>
            <p className="fr-small">Nothing after a few minutes? Check your spam folder, and make sure it&rsquo;s the email you applied&nbsp;with.</p>
            <button type="button" className="btn fr-btn is-white" onClick={() => setSent(false)}>
              Send another link
            </button>
          </div>
        ) : (
          <div>
            <h1>Sign in to your&nbsp;page.</h1>
            <p className="fr-dek">Type the email you applied with, and we&rsquo;ll send you a link that opens your page. There&rsquo;s no&nbsp;password.</p>
            <form className="fr-sign" method="post" onSubmit={submit} noValidate>
              <Field id="fr-email" label="Your email" error={error}>
                <input
                  id="fr-email"
                  name="email"
                  className="fr-in"
                  type="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={120}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setError('')
                  }}
                  {...errorProps('fr-email', !!error)}
                />
              </Field>
              <button type="submit" className="btn fr-btn is-white" disabled={sending}>
                {sending ? 'Sending...' : 'Email me my link'}
              </button>
            </form>
            <p className="fr-small">
              Haven&rsquo;t applied yet? <a href="/front-row#apply">Apply as a talent&nbsp;leader</a>
            </p>
          </div>
        )}
        <Pass name="Your name" sub="Talent leader" blank />
      </div>
    </section>
  )
}
