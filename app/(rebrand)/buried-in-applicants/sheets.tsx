'use client'

import { createContext, useContext, useEffect, useId, useState, type ReactNode } from 'react'
import { keepLast } from '@/lib/site-line'
import {
  EXAMPLES,
  RULES,
  SCALE,
  SCORE_ROWS,
  askText,
  emptyState,
  goodText,
  noAfterTalkText,
  noText,
  questionsText,
  readState,
  rulesText,
  scoreColumns,
  scoreText,
  type SheetState,
} from '@/lib/buried'

/**
 * The six sheets on /buried-in-applicants. What someone types in step 1 carries into the scoring sheet and the
 * emails, and it stays in their own browser (localStorage). Nothing is sent anywhere.
 */

const KEY = 'hp-buried-sheets'

const Ctx = createContext<{ s: SheetState; set: (next: Partial<SheetState>) => void; clear: () => void } | null>(null)

function useSheets() {
  const c = useContext(Ctx)
  if (!c) throw new Error('The sheets need SheetProvider around them')
  return c
}

export function SheetProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<SheetState>(emptyState)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(KEY)
      if (saved) setS(readState(JSON.parse(saved)))
    } catch {
      // Storage can be blocked or hold something unreadable; the sheets start empty.
    }
  }, [])

  const save = (next: SheetState) => {
    setS(next)
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      // Typing still works without storage; it just isn't there after a reload.
    }
  }
  const clear = () => {
    setS(emptyState())
    try {
      window.localStorage.removeItem(KEY)
    } catch {
      // Nothing was saved.
    }
  }

  return <Ctx.Provider value={{ s, set: (next) => save({ ...s, ...next }), clear }}>{children}</Ctx.Provider>
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (state !== 'copied') return
    const t = window.setTimeout(() => setState('idle'), 2400)
    return () => window.clearTimeout(t)
  }, [state])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <div className="ws-copy">
      <button type="button" className="btn btn-coral" onClick={copy}>
        {state === 'copied' ? 'Copied' : label}
      </button>
      <span className="sr-only" role="status">
        {state === 'copied' ? 'Copied' : ''}
      </span>
      {state === 'failed' && (
        <label className="ws-hand" role="alert">
          Your browser blocked the copy. Select the text here and copy it yourself.
          <textarea className="input" readOnly rows={6} value={text} onFocus={(e) => e.currentTarget.select()} />
        </label>
      )}
    </div>
  )
}

/** screenNote: the note is about using the page, so it stays off the printed sheet. */
function Sheet({ title, note, screenNote, children, copy }: { title: string; note?: string; screenNote?: boolean; children: ReactNode; copy: { text: string; label: string } }) {
  const id = useId()
  return (
    <div className="ws" role="group" aria-labelledby={id}>
      <h3 className="ws-h" id={id}>
        {keepLast(title)}
      </h3>
      {note && <p className={screenNote ? 'ws-note no-print' : 'ws-note'}>{keepLast(note)}</p>}
      {children}
      <CopyButton {...copy} />
    </div>
  )
}

function Field({ label, hint, value, onChange, rows, placeholder }: { label: string; hint?: string; value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  const id = useId()
  return (
    <div className="ws-field">
      <label htmlFor={id}>{keepLast(label)}</label>
      {hint && (
        <p className="ws-hint" id={`${id}-h`}>
          {keepLast(hint)}
        </p>
      )}
      {rows ? (
        <textarea id={id} className="input" rows={rows} maxLength={2000} placeholder={placeholder} value={value} aria-describedby={hint ? `${id}-h` : undefined} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} className="input" type="text" maxLength={200} placeholder={placeholder} value={value} aria-describedby={hint ? `${id}-h` : undefined} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  )
}

const swap = <T,>(list: T[], i: number, v: T) => list.map((x, j) => (j === i ? v : x))

export function GoodSheet() {
  const { s, set } = useSheets()
  return (
    <Sheet title="What good looks like" note="Fill it in together on the call." copy={{ text: goodText(s), label: 'Copy this sheet' }}>
      <div className="ws-cols">
        <div>
          <Field label="What’s the job?" value={s.role} onChange={(role) => set({ role })} placeholder="For example, Account Executive" />
          <Field label="Six months in, what will they have done?" value={s.outcome} onChange={(outcome) => set({ outcome })} rows={3} />
          <Field label="What’s nice to have?" hint="Nobody loses points for not having it." value={s.nice} onChange={(nice) => set({ nice })} rows={2} />
        </div>
        <div>
          <fieldset className="ws-set">
            <legend>What do they have to be able to do?</legend>
            <p className="ws-hint">{keepLast('Four at most. If you’d still interview someone who can’t do it, it goes under nice to have.')}</p>
            {s.musts.map((m, i) => (
              <label className="ws-num" key={i}>
                <span aria-hidden="true">{i + 1}</span>
                <span className="sr-only">Must have {i + 1}</span>
                <textarea className="input ws-one" rows={1} maxLength={200} value={m} onChange={(e) => set({ musts: swap(s.musts, i, e.target.value.replace(/\n+/g, ' ')) })} />
              </label>
            ))}
          </fieldset>
          <Field label="Who makes the final call, and by when?" value={s.decider} onChange={(decider) => set({ decider })} />
        </div>
      </div>
    </Sheet>
  )
}

export function RulesSheet() {
  const { s, set } = useSheets()
  return (
    <Sheet
      title="Who did your rules turn away?"
      note="Open the last 20 people each rule turned away. If you’d have called even one of them, change the rule, unless the law requires it."
      copy={{ text: rulesText(s), label: 'Copy this sheet' }}
    >
      <div className="ws-rules">
        {RULES.map((r, i) => (
          <div className="ws-rule" key={r.rule} role="group" aria-label={r.rule}>
            <div>
              <p className="ws-rule-n">{keepLast(r.rule)}</p>
              <p className="ws-hint">{keepLast(r.todo)}</p>
            </div>
            <Field label="How many did it turn away?" value={s.rules[i].count} onChange={(count) => set({ rules: swap(s.rules, i, { ...s.rules[i], count }) })} />
            <Field label="Who would you have called?" value={s.rules[i].called} onChange={(called) => set({ rules: swap(s.rules, i, { ...s.rules[i], called }) })} />
          </div>
        ))}
      </div>
    </Sheet>
  )
}

export function QuestionsSheet() {
  const { s, set } = useSheets()
  const id = useId()
  // A new job swaps in its examples, but never over a question someone wrote themselves.
  const theirs = (q: string) => !!q.trim() && !EXAMPLES.some((x) => x.questions.includes(q))
  const kept = s.questions.filter(theirs).length
  return (
    <Sheet title="Your two questions" screenNote note="Pick a job to see examples, then change the words to fit yours." copy={{ text: questionsText(s), label: 'Copy the questions' }}>
      <div className="ws-field ws-job no-print">
        <label htmlFor={id}>Show me examples for</label>
        <select
          id={id}
          className="input"
          value={s.job}
          onChange={(e) => {
            const pick = EXAMPLES.find((x) => x.job === e.target.value) ?? EXAMPLES[0]
            set({ job: pick.job, questions: s.questions.map((q, i) => (theirs(q) ? q : pick.questions[i])) })
          }}
        >
          {EXAMPLES.map((x) => (
            <option key={x.job}>{x.job}</option>
          ))}
        </select>
        <p className="ws-hint" role="status">
          {kept ? keepLast('Questions you’ve changed stay the way you wrote them. Empty the box to see an example again.') : ''}
        </p>
      </div>
      <div className="ws-cols">
        {s.questions.map((q, i) => (
          <Field key={i} label={`Question ${i + 1}`} value={q} onChange={(v) => set({ questions: swap(s.questions, i, v) })} rows={4} />
        ))}
      </div>
    </Sheet>
  )
}

export function ScoreSheet() {
  const { s } = useSheets()
  const cols = scoreColumns(s)
  return (
    <Sheet
      title="The scoring sheet"
      screenNote
      note={`Paste it into the first cell of an empty Excel or Google sheet. It has room for ${SCORE_ROWS} applicants and adds up the totals for you.`}
      copy={{ text: scoreText(s), label: 'Copy it as a spreadsheet' }}
    >
      <div className="ws-cols">
        <div>
          <h4 className="ws-sub">What you’re scoring</h4>
          <ol className="ws-list">
            {cols.map((c, i) => (
              <li key={i}>{keepLast(c)}</li>
            ))}
          </ol>
        </div>
        <div>
          <h4 className="ws-sub">How to score it</h4>
          <dl className="ws-scale">
            {SCALE.map((x) => (
              <div key={x.points}>
                <dt>{x.points}</dt>
                <dd>{keepLast(x.means)}</dd>
              </div>
            ))}
          </dl>
          <p className="ws-tie">{keepLast('Before you call someone with a high total, check that they didn’t get a 0 on a must have.')}</p>
        </div>
      </div>
      <table className="ws-grid tbl-keep">
        <thead>
          <tr>
            <th>Applicant</th>
            {cols.map((_, i) => (
              <th key={i}>{i + 1}</th>
            ))}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 12 }, (_, r) => (
            <tr key={r}>
              {Array.from({ length: cols.length + 2 }, (_, c) => (
                <td key={c} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Sheet>
  )
}

/** An email to copy, shown the way it will read. */
function Mail({ text }: { text: string }) {
  return (
    <div className="ws-mail">
      {text.split('\n\n').map((p, i) => (
        <p key={i}>{keepLast(p)}</p>
      ))}
    </div>
  )
}

export function AskSheet() {
  const { s } = useSheets()
  return (
    <Sheet title="The note to your shortlist" note="This part costs nothing. Send the same note to everyone, then write down one thing to ask each person about." copy={{ text: askText(s), label: 'Copy the email' }}>
      <Mail text={askText(s)} />
    </Sheet>
  )
}

export function NoSheets() {
  const { s } = useSheets()
  return (
    <div className="ws-pair">
      <Sheet title="If you never talked" copy={{ text: noText(s), label: 'Copy the email' }}>
        <Mail text={noText(s)} />
      </Sheet>
      <Sheet title="If you interviewed them" copy={{ text: noAfterTalkText(s), label: 'Copy the email' }}>
        <Mail text={noAfterTalkText(s)} />
      </Sheet>
    </div>
  )
}

export function KeepSheets() {
  const { clear } = useSheets()
  const [step, setStep] = useState<'idle' | 'sure' | 'cleared'>('idle')
  useEffect(() => {
    if (step === 'idle') return
    const t = window.setTimeout(() => setStep('idle'), step === 'sure' ? 8000 : 3000)
    return () => window.clearTimeout(t)
  }, [step])
  return (
    <div className="ba-keep">
      <button type="button" className="btn btn-coral" onClick={() => window.print()}>
        Print all six sheets
      </button>
      <button
        type="button"
        className="ba-clear"
        onClick={() => {
          if (step !== 'sure') return setStep('sure')
          clear()
          setStep('cleared')
        }}
      >
        {step === 'sure' ? 'Yes, clear all six sheets' : 'Clear what I typed'}
      </button>
      <span role="status" className="ba-cleared">
        {step === 'cleared' ? 'Cleared.' : ''}
      </span>
    </div>
  )
}
