'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { COMMENT_MAX } from '@/lib/page-comments'

/**
 * One question at the top of the footer, on every page (Jan 2, 2027). It sits
 * in the page, not on top of it, so it can't cover a button on a phone.
 * Comments go to the dashboard. Nobody is asked who they are.
 */
export const tellUsCss = `
  .tu{display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;margin-bottom:40px;padding:22px 26px;background:#fff;color:var(--ink,#1A1A22);border-radius:14px;}
  .tu-q{flex:1 1 280px;font-weight:900;font-size:20px;line-height:1.3;text-wrap:balance;}
  .tu-btn{flex:none;min-height:48px;padding:13px 22px;border:2px solid var(--ink,#1A1A22);border-radius:8px;background:var(--indigo,#6C47FF);color:#fff;font:inherit;font-weight:800;font-size:16px;line-height:1.1;cursor:pointer;}
  .tu-btn:hover{background:var(--indigo-deep,#4B2BD6);}
  .tu-btn:disabled{background:var(--indigo-deep,#4B2BD6);cursor:progress;}
  .tu form{flex:1 1 100%;display:grid;gap:10px;justify-items:start;}
  .tu label{font-weight:700;font-size:16px;color:var(--ink,#1A1A22);}
  .tu textarea{display:block;width:100%;min-height:104px;padding:12px 14px;border:1.5px solid var(--rule-field,#7C7C8C);border-radius:8px;background:#fff;color:var(--ink,#1A1A22);font:inherit;font-size:16px;line-height:1.5;resize:vertical;}
  .tu-fine{font-size:14.5px;line-height:1.5;color:var(--ink-2,#4A4A5A);text-wrap:pretty;}
  .tu-bad{font-size:15px;font-weight:700;color:var(--coral-text,#C42E48);}
  .tu-trap{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;}
  .site-footer .tu :focus-visible{outline:3px solid var(--indigo,#6C47FF);outline-offset:2px;}
  @media(max-width:600px){.tu{padding:20px 18px;margin-bottom:32px;}.tu-btn{width:100%;}}
`

export function TellUs() {
  const id = useId()
  const [step, setStep] = useState<'ask' | 'write' | 'sending' | 'done'>('ask')
  const [error, setError] = useState('')
  const thanks = useRef<HTMLParagraphElement>(null)

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setStep('sending')
    setError('')
    const res = await fetch('/api/comment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: form.get('text'), company: form.get('company'), page: window.location.pathname }),
    }).catch(() => null)
    if (res?.ok) {
      setStep('done')
      requestAnimationFrame(() => thanks.current?.focus())
      return
    }
    const said = (await res?.json().catch(() => null)) as { error?: string } | null
    setError(said?.error ?? 'That didn’t send. Try it again.')
    setStep('write')
  }

  if (step === 'done') {
    return (
      <div className="tu">
        <p className="tu-q" ref={thanks} tabIndex={-1} style={{ outline: 'none' }}>
          Thank you, that helps. We&rsquo;ll go look at this&nbsp;page.
        </p>
      </div>
    )
  }

  return (
    <section className="tu" aria-labelledby={`${id}-q`} data-clarity-mask="true">
      <p className="tu-q" id={`${id}-q`}>
        Did something on this page not make&nbsp;sense?
      </p>
      {step === 'ask' ? (
        <button type="button" className="tu-btn" onClick={() => setStep('write')}>
          Tell&nbsp;us
        </button>
      ) : (
        <form onSubmit={send}>
          <label htmlFor={`${id}-t`}>What confused you, or what were you looking for?</label>
          <textarea
            id={`${id}-t`}
            name="text"
            required
            minLength={3}
            maxLength={COMMENT_MAX}
            autoFocus
            readOnly={step === 'sending'}
            aria-describedby={`${id}-f`}
          />
          <p className="tu-fine" id={`${id}-f`}>
            We don&rsquo;t ask who you are, so we can&rsquo;t write back. Please leave out names and phone&nbsp;numbers.
          </p>
          <div className="tu-trap" aria-hidden="true">
            <input name="company" tabIndex={-1} autoComplete="off" />
          </div>
          {error && (
            <p className="tu-bad" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="tu-btn" disabled={step === 'sending'}>
            {step === 'sending' ? 'Sending...' : 'Send it'}
          </button>
        </form>
      )}
    </section>
  )
}
