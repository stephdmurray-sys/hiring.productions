'use client'

import { useState } from 'react'
import { ASK, ASK_TEXT, teamLines } from '@/lib/team-line'
import { keepLast } from '@/lib/site-line'
import { StepHead } from './tool-hero'
import { Capture } from './capture'

/**
 * The employer value proposition in three steps (Stephanie, Jan 1, 2027):
 * ask the team, build the line, check it with the people who answered. Step 1
 * is there for a talent leader who has no answers yet. Everything runs in the
 * browser; the answers are only sent if they ask for the email.
 * Styles: value-prop-css.ts and team-line-css.ts.
 */

const WHO = [
  { who: 'People who started this year', why: 'They still remember why they said yes.' },
  { who: 'Your best people', why: 'They could work anywhere, and they’re still here.' },
  { who: 'Somebody who left', why: 'Swap question 2 for “What would have kept you?”' },
]

const FIELDS = [
  { key: 'join', q: 'Why do people join?', lead: 'because', example: 'they get a real say in what we build' },
  { key: 'stay', q: 'Why do they stay?', lead: 'because', example: 'their manager goes to bat for them' },
  { key: 'hard', q: 'What’s the hardest part?', lead: '', example: 'the last week of every month is a lot' },
  { key: 'role', q: 'What role are you hiring for?', lead: '', example: 'Senior data analyst' },
] as const

export function TeamLineBuilder() {
  const [a, setA] = useState({ join: '', stay: '', hard: '', role: '' })
  const [copied, setCopied] = useState<string | null>(null)
  const { mainLine, moments, check, lineReady, filled } = teamLines(a)

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard can be blocked; the text is on screen to copy by hand.
    }
    setCopied(id)
    window.setTimeout(() => setCopied((c) => (c === id ? null : c)), 1600)
  }

  return (
    <>
      <section className="wrap sec sl-sec sl-sec-hiring tl-sec tl-first" id="ask">
        <StepHead n={1} title="Ask your team" sub="Send this to about 10 people. If your team is smaller, ask everybody." />
        <div className="tl-ask">
          <div className="tl-msg">
            <p>{ASK.intro}</p>
            <ol>
              {ASK.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
            <p>{keepLast(ASK.outro)}</p>
            <button type="button" className="btn btn-coral" onClick={() => copy('ask', ASK_TEXT)}>
              {copied === 'ask' ? 'Copied' : 'Copy the message'}
            </button>
          </div>
          <div className="tl-who">
            <h3>Who to ask</h3>
            <ul>
              {WHO.map((w) => (
                <li key={w.who}>
                  <b>{w.who}</b>
                  <span>{keepLast(w.why)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap sec sl-sec sl-sec-hiring tl-sec" id="build">
        <StepHead n={2} title="Build your line" sub="Use the reason you heard the most, in their words." />
        <div className="vp vp-hiring tl-build">
          <div className="vp-in">
            {FIELDS.map((f) => (
              <label className="tl-field" key={f.key}>
                <span className="vp-q">{f.q}</span>
                <span className="tl-row">
                  {f.lead && <span className="vp-lead-k">{f.lead}</span>}
                  {f.key === 'role' ? (
                    <input type="text" value={a.role} onChange={(e) => setA({ ...a, role: e.target.value })} placeholder={f.example} maxLength={60} />
                  ) : (
                    <textarea rows={2} value={a[f.key]} onChange={(e) => setA({ ...a, [f.key]: e.target.value })} placeholder={f.example} maxLength={120} />
                  )}
                </span>
                {f.key === 'join' && <span className="vp-hint">Change “I” to “they” so it reads&nbsp;right.</span>}
              </label>
            ))}
            <p className="vp-private">Nothing you type is saved. It’s only sent if you ask us to email it to&nbsp;you.</p>
          </div>

          <div className="vp-main">
            <p className="vp-where">Your line</p>
            <p className="vp-main-text">{mainLine}</p>
            <button type="button" className="btn btn-coral" disabled={!lineReady} onClick={() => copy('line', mainLine)}>
              {copied === 'line' ? 'Copied' : 'Copy your line'}
            </button>
          </div>

          <div className="tl-uses">
            <h3 className="vp-out-k">Where to use it</h3>
            <div className="vp-cards">
              {moments.map((m) => (
                <div className="vp-card" key={m.where}>
                  <p className="vp-where">{m.where}</p>
                  <p className="vp-text">{m.text}</p>
                  {m.note && (
                    <p className="vp-note">
                      {m.note}
                      {m.src && (
                        <>
                          {' '}
                          <a href={m.src.url} rel="nofollow noopener" target="_blank">
                            Source: {m.src.label}
                          </a>
                        </>
                      )}
                    </p>
                  )}
                  <button type="button" className="vp-copy" aria-label={`Copy: ${m.where}`} onClick={() => copy(m.where, m.text)}>
                    {copied === m.where ? 'Copied' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>
            {filled && (
              <div className="vp-capture">
                <Capture
                  source="vp_hiring"
                  audience="hiring"
                  promise="Get your line and all four ways to use it by email, ready for your next job post."
                  cta="Email me our lines"
                  done="Sent. Your team’s lines are in your inbox."
                  extras={{ mail_join: a.join.slice(0, 120), mail_stay: a.stay.slice(0, 120), mail_hard: a.hard.slice(0, 120), mail_role: a.role.slice(0, 60) }}
                  newsletter
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="wrap sec sl-sec sl-sec-hiring tl-sec" id="check">
        <div className="tl-check">
          <StepHead n={3} title="Check it with them" sub="Send it back to a few people who answered. If they wouldn’t say it, change it." />
          <div className="tl-msg tl-msg-check">
            {check.split('\n\n').map((p, i) => (
              <p key={i} className={i === 1 ? 'tl-line' : undefined}>
                {p}
              </p>
            ))}
            <button type="button" className="btn btn-coral" disabled={!lineReady} onClick={() => copy('check', check)}>
              {copied === 'check' ? 'Copied' : 'Copy the message'}
            </button>
            {!lineReady && <p className="tl-wait">Your line fills in here once step 2 is&nbsp;done.</p>}
          </div>
        </div>
      </section>
    </>
  )
}
