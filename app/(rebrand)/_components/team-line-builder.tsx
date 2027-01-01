'use client'

import { useState } from 'react'
import { ASK, ASK_TEXT, teamLines } from '@/lib/team-line'
import { keepLast } from '@/lib/site-line'
import { StepHead } from './tool-hero'
import { Capture } from './capture'

/**
 * The employer value proposition in three steps (Stephanie, Jan 1, 2027):
 * ask the team, build the line, check it with the people who answered, then
 * use it. Step 1 is there for a talent leader who has no answers yet.
 * Everything runs in the browser; the answers are only sent if they ask for
 * the email. Styles: value-prop-css.ts and team-line-css.ts.
 */

const WHO = [
  { who: 'People who started this year', why: 'They remember why they said yes.' },
  { who: 'Your best people', why: 'They could work anywhere and they still stay.' },
  { who: 'Different jobs and levels', why: 'One team’s answer isn’t everybody’s.' },
]

const FIELDS = [
  { key: 'join', q: 'Why do people join?', because: true, example: 'they get a real say in what we build' },
  { key: 'stay', q: 'Why do they stay?', because: true, example: 'their manager goes to bat for them' },
  { key: 'hard', q: 'What’s the hardest part?', because: false, example: 'the last week of every month is a lot' },
] as const

const MAX = 200

export function TeamLineBuilder() {
  const [a, setA] = useState({ join: '', stay: '', hard: '' })
  const [copied, setCopied] = useState<{ id: string; ok: boolean } | null>(null)
  const { mainLine, moments, check, lineReady, filled } = teamLines(a)

  const copy = async (id: string, text: string) => {
    let ok = true
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard can be blocked; the text is on screen to copy by hand.
      ok = false
    }
    setCopied({ id, ok })
    window.setTimeout(() => setCopied((c) => (c?.id === id ? null : c)), ok ? 1600 : 4000)
  }
  const label = (id: string, idle: string) => (copied?.id !== id ? idle : copied.ok ? 'Copied' : 'Select the words to copy')

  return (
    <>
      <section className="wrap sec sl-sec sl-sec-hiring tl-sec tl-first" id="ask">
        <StepHead n={1} title="Ask your team" sub="Send this to about 10 people, or everybody if your team is small." />
        <div className="tl-two tl-ask">
          <div className="tl-msg">
            <p>{ASK.intro}</p>
            <ol>
              {ASK.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
            <p>{keepLast(ASK.outro)}</p>
            <button type="button" className="btn btn-coral" onClick={() => copy('ask', ASK_TEXT)}>
              {label('ask', 'Copy the message')}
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
        <StepHead n={2} title="Build your line" sub="When the answers come in, use the reason you heard the most." />
        <div className="vp vp-hiring tl-two tl-build">
          <div className="vp-in">
            {FIELDS.map((f) => (
              <label className="tl-field" key={f.key}>
                <span className="vp-q">{f.q}</span>
                <span className="tl-row">
                  {f.because && <span className="vp-lead-k">because</span>}
                  <textarea rows={2} value={a[f.key]} onChange={(e) => setA({ ...a, [f.key]: e.target.value })} placeholder={f.example} maxLength={MAX} />
                </span>
              </label>
            ))}
            <p className="vp-private">What you type stays on this page unless you email it to&nbsp;yourself.</p>
          </div>

          <div className="vp-main">
            <p className="vp-where">Your line</p>
            <p className="vp-main-text">{mainLine}</p>
            <button type="button" className="btn btn-coral" disabled={!lineReady} onClick={() => copy('line', mainLine)}>
              {label('line', 'Copy your line')}
            </button>
            {!lineReady && <p className="tl-wait">Fill in the first two&nbsp;boxes.</p>}
          </div>
        </div>
      </section>

      <section className="wrap sec sl-sec sl-sec-hiring tl-sec" id="check">
        <div className="tl-two tl-check">
          <StepHead n={3} title="Check it with them" sub="Send it back to a few people who answered. If they wouldn’t say it, change it." />
          <div className="tl-msg">
            {check.split('\n\n').map((p, i) => (
              <p key={i} className={i === 1 ? 'tl-line' : undefined}>
                {keepLast(p)}
              </p>
            ))}
            <button type="button" className="btn btn-coral" disabled={!lineReady} onClick={() => copy('check', check)}>
              {label('check', 'Copy the message')}
            </button>
            {!lineReady && <p className="tl-wait">Your line fills in here once step 2 is&nbsp;done.</p>}
          </div>
        </div>
      </section>

      <section className="wrap sec sl-sec sl-sec-hiring tl-sec vp-hiring" id="use">
        <StepHead title="Now use it" sub="Put your line in the job post and your first message. When a candidate asks, say it like this." />
        <div className="tl-two tl-uses">
          {moments.map((m, i) => (
            <div className="vp-card" key={m.where}>
              <p className="vp-where">{m.where}</p>
              <p className="vp-text">{m.text}</p>
              <p className="vp-note">{keepLast(m.note)}</p>
              <button type="button" className="vp-copy" aria-label={`Copy: ${m.where}`} disabled={i === 0 ? !filled : !lineReady} onClick={() => copy(m.where, m.text)}>
                {label(m.where, 'Copy')}
              </button>
            </div>
          ))}
        </div>
        {filled && (
          <div className="tl-mail">
            <Capture
              source="vp_hiring"
              audience="hiring"
              promise={keepLast('Get your line and both answers by email, ready for your next job post.')}
              cta="Email me our line"
              done="Sent. Your team’s line is in your inbox."
              extras={{ mail_join: a.join.slice(0, MAX), mail_stay: a.stay.slice(0, MAX), mail_hard: a.hard.slice(0, MAX) }}
              newsletter
            />
          </div>
        )}
      </section>
    </>
  )
}
