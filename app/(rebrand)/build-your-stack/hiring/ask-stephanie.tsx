'use client'

import { useState } from 'react'
import { OWNERSHIP_DISCLOSURE } from '@/lib/repvera'
import { KeepLast } from '../../_components/keep-last'

/**
 * The human answer, last on the hiring stack page. It was its own page at
 * /hiring-stack (and /consulting before that); both addresses land here.
 * Free, no sales call, no vendor in the answer.
 */

const HIRES = ['Under 20 hires a year', '20 to 50 hires a year', '50+ hires a year', 'High-volume hourly']

export function AskStephanie() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus('error')
        setError(json.error ?? 'Something went wrong. Email hello@hiring.productions and we\u2019ll take it from there.')
        return
      }
      setStatus('done')
    } catch {
      setStatus('error')
      setError('Something went wrong. Email hello@hiring.productions and we\u2019ll take it from there.')
    }
  }

  return (
    <section className="wrap sec cs" id="ask" aria-labelledby="ask-h">
      <div className="cs-side">
        <h2 id="ask-h">
          <KeepLast text="Want Stephanie to pick for you?" />
        </h2>
        <p>Tell her how you hire. She&rsquo;ll email you the applicant tracking system, job boards and screening setup she&rsquo;d run for your team, and&nbsp;why.</p>
        <p>It&rsquo;s free, there&rsquo;s no sales call, and no vendor can pay to be in the&nbsp;answer.</p>
        <p className="cs-who">
          Stephanie Murray has spent nearly 20 years in talent. Her team won Talent Strategy of the Year at the 2025 Transform Awards. <a href="/about/stephanie">About&nbsp;Stephanie</a>
        </p>
      </div>
      <div className="cs-form">
        {status === 'done' ? (
          <div className="cs-done" role="status">
            <b>Got it.</b> Your recommendation lands in your inbox within two business days, from Stephanie, with the reasoning attached. If
            it hasn&rsquo;t arrived by then, check your spam folder.
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            <label htmlFor="rec-name">Your name</label>
            <input id="rec-name" name="name" required maxLength={120} autoComplete="name" />

            <label htmlFor="rec-email">Work email</label>
            <input id="rec-email" name="email" type="email" required maxLength={200} autoComplete="email" />

            <label htmlFor="rec-company">Company</label>
            <input id="rec-company" name="company" required maxLength={160} autoComplete="organization" />

            <label htmlFor="rec-hires">How many hires a year?</label>
            <select id="rec-hires" name="hires" required defaultValue="">
              <option value="" disabled>
                Pick the closest
              </option>
              {HIRES.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>

            <label htmlFor="rec-roles">What are you hiring?</label>
            <input id="rec-roles" name="roles" required maxLength={240} placeholder="2 engineers, a nurse practitioner, seasonal warehouse staff" />

            <label htmlFor="rec-stack">What do you use now?</label>
            <input id="rec-stack" name="stack" maxLength={240} placeholder="An ATS, job boards, spreadsheets, nothing yet" />

            <label htmlFor="rec-pain">What&rsquo;s breaking right now?</label>
            <textarea id="rec-pain" name="pain" maxLength={2000} placeholder="Slow to offer, no view of the pipeline, candidates ghosting, too many tools" />

            <button className="btn btn-coral" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending\u2026' : 'Send my situation'}
            </button>
            {status === 'error' && (
              <p className="cs-error" role="alert">
                {error}
              </p>
            )}
            <p className="cs-fine">
              {OWNERSHIP_DISCLOSURE} <a href="/privacy">Privacy</a>
            </p>
          </form>
        )}
      </div>
    </section>
  )
}

export const askCss = `
  .cs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(36px,6vw,88px);align-items:start;padding-bottom:clamp(96px,11vw,150px);}
  .cs-side h2{margin:0;}
  .cs-side p{margin:20px 0 0;max-width:520px;font-size:clamp(18px,1.6vw,20px);line-height:1.55;color:var(--ink-2);text-wrap:pretty;}
  .cs-side .cs-who{font-size:16.5px;}
  .cs-side a{color:var(--coral-text);font-weight:700;text-decoration:underline;text-underline-offset:3px;}
  .cs-side a:hover{text-decoration-thickness:2px;}
  .cs-form{background:var(--surface);border:3px solid var(--ink);border-radius:20px;box-shadow:8px 8px 0 var(--ink);padding:clamp(24px,3.4vw,40px);}
  .cs-form label{display:block;font-weight:800;font-size:16px;color:var(--ink);margin:20px 0 8px;}
  .cs-form label:first-of-type{margin-top:0;}
  .cs-form input,.cs-form select,.cs-form textarea{width:100%;min-height:52px;border:1.5px solid var(--rule-field);border-radius:var(--r);padding:12px 14px;background:var(--surface);color:var(--ink);font:inherit;font-size:16px;box-sizing:border-box;}
  .cs-form textarea{min-height:110px;resize:vertical;}
  .cs-form input:focus,.cs-form select:focus,.cs-form textarea:focus{border-color:var(--ink);outline:3px solid var(--coral);outline-offset:1px;}
  .cs-form ::placeholder{color:var(--ink-3);opacity:1;}
  .cs-form .btn{width:100%;margin-top:26px;font-size:17px;padding:18px 22px;}
  .cs-form .btn:disabled{opacity:.6;cursor:default;}
  .cs-fine{margin-top:16px;font-size:14px;line-height:1.55;color:var(--ink-3);}
  .cs-fine a{text-decoration:underline;text-underline-offset:3px;}
  .cs-error{margin-top:12px;font-size:15px;color:var(--coral-text);font-weight:700;}
  .cs-done{font-size:19px;line-height:1.6;color:var(--ink);}
  .cs-done b{display:block;font-size:clamp(26px,2.8vw,32px);font-weight:900;letter-spacing:-0.02em;margin-bottom:10px;}
  @media(max-width:880px){.cs{grid-template-columns:minmax(0,1fr);}}
  @media(max-width:480px){.cs-form{box-shadow:5px 5px 0 var(--ink);}}
`
