'use client'

import { useEffect, useRef, useState } from 'react'
import { SignInShell, bodyStyle, titleStyle } from '../shell'

/**
 * Dashboard sign-in, step two (Dec 28, 2026): the page the emailed link
 * opens. The tap matters: some mail apps open links by themselves to scan
 * them, and that must not use up the one-time link.
 *
 * The secret rides after the # so it never reaches a server log or the
 * analytics scripts, and it is wiped from the address bar on arrival.
 */
export default function AdminSignInLinkPage() {
  const token = useRef('')
  const [state, setState] = useState<'ready' | 'opening' | 'failed'>('ready')

  useEffect(() => {
    token.current = window.location.hash.slice(1)
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname)
    if (!token.current) setState('failed')
  }, [])

  const open = async () => {
    setState('opening')
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: token.current }),
      })
      if (res.ok) {
        window.location.replace('/admin')
        return
      }
    } catch {
      // falls through to the message below
    }
    setState('failed')
  }

  if (state === 'failed') {
    return (
      <SignInShell>
        <h1 style={titleStyle}>This link doesn&apos;t work anymore</h1>
        <p style={bodyStyle}>Each link works once, for 15 minutes. Ask for a new one and open the newest&nbsp;email.</p>
        <a className="adm-primary" href="/admin/sign-in" style={{ width: '100%', textDecoration: 'none', boxSizing: 'border-box' }}>
          Get a new link
        </a>
      </SignInShell>
    )
  }

  return (
    <SignInShell>
      <h1 style={titleStyle}>Open your dashboard</h1>
      <p style={bodyStyle}>This browser stays signed in for 30&nbsp;days.</p>
      <button type="button" className="adm-primary" onClick={open} disabled={state === 'opening'} style={{ width: '100%' }}>
        {state === 'opening' ? 'Opening...' : 'Open my dashboard'}
      </button>
    </SignInShell>
  )
}
