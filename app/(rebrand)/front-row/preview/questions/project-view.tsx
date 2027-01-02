'use client'

import { useEffect, useRef, useState } from 'react'
import { QUESTIONS, WITH_RECORDING } from '@/lib/front-row-options'
import { CHANGED, DOES, MEMBERS, TOOL, TRIES } from '../project'

const NEED = 5

/** Her part of a project on one screen: okay the questions, pick five people, press one button. */
export function Project() {
  const [words, setWords] = useState(CHANGED.map((c) => c.theirs))
  const [picked, setPicked] = useState<string[]>(['maya', 'dev', 'renee'])
  const [sent, setSent] = useState(false)
  const done = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (sent) done.current?.focus()
  }, [sent])

  const full = picked.length === NEED
  const names = MEMBERS.filter((m) => picked.includes(m.id)).map((m) => m.name.split(' ')[0])

  if (sent) {
    return (
      <section className="adm-box">
        <div ref={done} tabIndex={-1} style={{ outline: 'none' }}>
          <h1 className="adm-h2">You said yes to {TOOL}</h1>
          <p className="adm-sub" style={{ margin: '10px 0 24px', fontSize: 17 }}>
            They get the final 10 questions, the agreement and the {WITH_RECORDING} invoice. Once they&rsquo;ve paid and sent the logins, {names.slice(0, -1).join(', ')} and {names.at(-1)} get asked. They can pass on the tool or on being recorded. If someone does, you pick another person right here, and the company never hears that&nbsp;name.
          </p>
          <a className="adm-primary" href="/front-row/preview/leader?recorded=1" style={{ textDecoration: 'none' }}>
            See what a leader opens
          </a>
        </div>
      </section>
    )
  }

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <header>
        <h1 className="adm-h2" style={{ fontSize: 'clamp(28px,4vw,38px)', margin: 0 }}>{TOOL}</h1>
        <p className="adm-sub" style={{ margin: '8px 0 0', fontSize: 17, maxWidth: '64ch' }}>
          {DOES} They sent this in today and added the recordings. Nobody has paid or been asked&nbsp;yet.
        </p>
      </header>

      <section className="adm-box" aria-labelledby="pj-q">
        <div className="adm-head">
          <div>
            <h2 id="pj-q" className="adm-h2">1. Okay their questions</h2>
            <p className="adm-sub">They wrote two of their own, so those are the only two to check. If you change one, they see your version before they&nbsp;pay.</p>
          </div>
        </div>
        <ul className="adm-list">
          {CHANGED.map((c, i) => {
            const changed = words[i] !== c.theirs
            const set = (v: string) => setWords(words.map((w, n) => (n === i ? v : w)))
            return (
              <li key={c.n} className="pj-q">
                <label className="adm-label" htmlFor={`pj-${i}`} style={{ margin: 0 }}>
                  Question {c.n + 1}
                </label>
                <textarea id={`pj-${i}`} className="adm-field" rows={1} maxLength={200} value={words[i]} aria-describedby={`pj-${i}-n`} onChange={(e) => set(e.target.value.replace(/\n/g, ' '))} />
                <p id={`pj-${i}-n`} className={changed ? 'adm-status' : 'adm-flag'} style={{ margin: 0, fontSize: 15 }} role="status">
                  {changed ? 'Changed. They’ll see your version.' : c.note}
                </p>
                <div>
                  <button type="button" className="adm-btn" onClick={() => set(changed ? c.theirs : c.hers)}>
                    {changed ? 'Put theirs back' : `Change it to “${c.hers.replace(/ (\S+)$/, '\u00a0$1')}”`}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
        <details className="adm-fold">
          <summary>The other 8 are ours, word for word</summary>
          <ol className="pj-list">
            {QUESTIONS.map((q, i) => (CHANGED.some((c) => c.n === i) ? null : <li key={q} value={i + 1}>{q}</li>))}
          </ol>
        </details>
        <h3 className="adm-label" style={{ margin: '28px 0 8px' }}>What they want people to try</h3>
        <ol className="pj-list">
          {TRIES.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
        <p className="adm-sub" style={{ marginTop: 10 }}>All three have to fit in about 30 minutes. If one looks long, ask them to shorten&nbsp;it.</p>
      </section>

      <section className="adm-box" aria-labelledby="pj-p">
        <div className="adm-head">
          <div>
            <h2 id="pj-p" className="adm-h2">2. Pick {NEED} people</h2>
            <p className="adm-sub">Everyone here has agreed to the terms. Nobody hears from you until the company pays, and the company only gets the names of people who say&nbsp;yes.</p>
          </div>
        </div>
        <ul className="pj-list-p">
          {MEMBERS.map((m) => {
            const on = picked.includes(m.id)
            return (
              <li key={m.id}>
                <label className="pj-p">
                  <input type="checkbox" checked={on} disabled={full && !on} onChange={() => setPicked(on ? picked.filter((x) => x !== m.id) : [...picked, m.id])} />
                  <span>
                    <b>{m.name}</b>
                    {m.title}, {m.field.toLowerCase()}
                  </span>
                  <span>Knows {m.knows}</span>
                </label>
              </li>
            )
          })}
        </ul>
        <div className="adm-send pj-send" style={{ marginTop: 24 }}>
          <span className="pj-count" role="status">
            {picked.length} of {NEED} picked
          </span>
          <button type="button" className="adm-primary" disabled={!full || words.some((w) => w.trim().length < 5)} onClick={() => setSent(true)}>
            Say yes to {TOOL}
          </button>
        </div>
      </section>
    </div>
  )
}
