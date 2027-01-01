'use client'

import { useState } from 'react'
import { ASK, ASK_TEXT, teamLines } from '@/lib/team-line'
import { keepLast } from '@/lib/site-line'
import { StepHead } from './tool-hero'
import { Capture } from './capture'

/**
 * The employer value proposition in two steps (Stephanie, Jan 1, 2027): ask
 * the team, then build the line. Step 1 is there for a talent leader who has
 * no answers yet. The line shows once and nothing explains the obvious: she
 * cut a "Check it with them" step for repeating it and talking down.
 * Everything runs in the browser; the answers are only sent if they ask for
 * the email. Styles: value-prop-css.ts and team-line-css.ts.
 */

const FIELDS = [
  { key: 'join', q: 'Why do people join?', because: true, example: 'they get a real say in what we build' },
  { key: 'stay', q: 'Why do they stay?', because: true, example: 'their manager goes to bat for them' },
  { key: 'hard', q: 'What’s the hardest part?', because: false, example: 'the last week of every month is a lot' },
] as const

const MAX = 200

export function TeamLineBuilder() {
  const [a, setA] = useState({ join: '', stay: '', hard: '' })
  const [copied, setCopied] = useState<{ id: string; ok: boolean } | null>(null)
  const { mainLine, hardLine, lineReady, filled } = teamLines(a)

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
        <StepHead n={1} title="Ask your team" sub="Send this to about 10 people: new hires, your best people, and a mix of jobs and levels." />
        <div className="tl-msg">
          <div>
            <p>{keepLast(ASK.intro)}</p>
            <ol>
              {ASK.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
            <p>{keepLast(ASK.outro)}</p>
          </div>
          <button type="button" className="btn btn-coral" onClick={() => copy('ask', ASK_TEXT)}>
            {label('ask', 'Copy the message')}
          </button>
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
            <p className="tl-use">For the job post and your first&nbsp;message.</p>
            <button type="button" className="btn btn-coral" disabled={!lineReady} onClick={() => copy('line', mainLine)}>
              {label('line', 'Copy your line')}
            </button>
            <div className="tl-hard">
              <p className="vp-where">When they ask about the hard&nbsp;part</p>
              <p className="tl-hard-text">{hardLine}</p>
            </div>
          </div>
        </div>
        {filled && (
          <div className="tl-mail">
            <Capture
              source="vp_hiring"
              audience="hiring"
              promise={keepLast('Get your line by email, ready for your next job post.')}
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
