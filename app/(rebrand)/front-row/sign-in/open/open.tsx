'use client'

import { useEffect, useRef, useState } from 'react'
import { MY_PAGE_PATH, SIGN_IN_PATH } from '@/lib/front-row-options'
import { Pass } from '../../pass'

/**
 * Sign-in, step two: the page the emailed link opens. The tap matters,
 * because some mail apps open links on their own and that must not use up
 * the link. The secret rides after the # so it never reaches a server log,
 * and it's wiped from the address bar on arrival.
 */
export function Open() {
  const token = useRef('')
  const [state, setState] = useState<'ready' | 'opening' | 'again' | 'failed'>('ready')

  useEffect(() => {
    // Strict mode runs this twice. The second time the address is already clean.
    if (!token.current) token.current = window.location.hash.slice(1)
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname)
    if (!token.current) setState('failed')
  }, [])

  async function open() {
    setState('opening')
    const res = await fetch('/api/front-row/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: token.current }),
    }).catch(() => null)
    if (res?.ok) window.location.replace(MY_PAGE_PATH)
    // Only a 400 means the link is used up. Anything else can be tried again.
    else setState(res?.status === 400 ? 'failed' : 'again')
  }

  return (
    <section className="fr-thx">
      <div className="wrap">
        {state === 'failed' ? (
          <div role="alert">
            <h1>This link doesn&rsquo;t work&nbsp;anymore.</h1>
            <p className="fr-dek">Each link works once, for 15 minutes. Ask for a new one and open the newest&nbsp;email.</p>
            <a className="btn fr-btn is-white" href={SIGN_IN_PATH}>
              Get a new link
            </a>
          </div>
        ) : (
          <div>
            <h1>Your page is&nbsp;ready.</h1>
            <p className="fr-dek">This browser stays signed in for 30 days. If it isn&rsquo;t yours, sign out when you&rsquo;re&nbsp;done.</p>
            <button type="button" className="btn fr-btn is-white" onClick={open} disabled={state === 'opening'}>
              {state === 'opening' ? 'Opening...' : 'Open my page'}
            </button>
            {state === 'again' && (
              <p className="fr-err" role="alert" style={{ marginTop: 20 }}>
                That didn&rsquo;t go through. Wait a minute and try&nbsp;again.
              </p>
            )}
          </div>
        )}
        <Pass name="Your name" sub="Talent leader" blank />
      </div>
    </section>
  )
}
