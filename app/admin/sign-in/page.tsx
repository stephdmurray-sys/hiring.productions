'use client'

import { useState } from 'react'
import { SignInShell, bodyStyle, titleStyle } from './shell'

/**
 * Dashboard sign-in, step one (Dec 28, 2026): type your email, get a link.
 * The answer is the same for every address, so this page never says which
 * address can get in.
 */
export default function AdminSignInPage() {
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      const res = await fetch('/api/admin/sign-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const json = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setError(json.error ?? "That didn't go through. Try again in a minute.")
        return
      }
      setSent(true)
    } catch {
      setError("That didn't go through. Check your connection and try again.")
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <SignInShell>
        <h1 style={titleStyle}>Check your email</h1>
        <p style={bodyStyle}>
          If this address can open the dashboard, a sign-in link is on its way. It works once and stops working in 15
          minutes.
        </p>
        <p style={{ ...bodyStyle, fontSize: 14 }}>Open the link in the browser you want to stay signed in on.</p>
        <button type="button" className="adm-btn" onClick={() => setSent(false)}>
          Send another link
        </button>
      </SignInShell>
    )
  }

  return (
    <SignInShell>
      <h1 style={titleStyle}>Sign in to your dashboard</h1>
      <p style={bodyStyle}>Type your email and we&apos;ll send you a link that opens it.</p>
      <form onSubmit={submit} noValidate>
        <label htmlFor="adm-email" style={{ display: 'block', fontWeight: 700, fontSize: 14, marginBottom: 8 }}>
          Email
        </label>
        <input
          id="adm-email"
          className="adm-field"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={error ? 'adm-error' : undefined}
          aria-invalid={error ? true : undefined}
        />
        {error && (
          <p id="adm-error" role="alert" style={{ color: '#FFB3C0', fontSize: 14, margin: '10px 0 0' }}>
            {error}
          </p>
        )}
        <button
          type="submit"
          className="adm-primary"
          disabled={sending || !email.trim()}
          style={{ width: '100%', marginTop: 16 }}
        >
          {sending ? 'Sending...' : 'Email me a sign-in link'}
        </button>
      </form>
    </SignInShell>
  )
}
