'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Field, errorProps } from '../../field'
import { ASKED, LEADERS } from '../project'

/** The company's 10 questions and a box for each. Maya's answers are filled in so you can press through it. */
export function AnswerForm({ recorded }: { recorded: boolean }) {
  const [answers, setAnswers] = useState(LEADERS[0].answers)
  const [bad, setBad] = useState<number[]>([])
  const [sent, setSent] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const thanks = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!sent) return
    thanks.current?.focus({ preventScroll: true })
    thanks.current?.scrollIntoView({ block: 'center' })
  }, [sent])

  const count = answers.filter((a) => a.trim()).length

  function submit(e: FormEvent) {
    e.preventDefault()
    const empty = answers.flatMap((a, i) => (a.trim() ? [] : [i]))
    setBad(empty)
    if (empty.length) form.current?.querySelector<HTMLElement>(`#ld-${empty[0]}`)?.focus()
    else setSent(true)
  }

  if (sent) {
    return (
      <div className="fr-done" ref={thanks} tabIndex={-1}>
        <h3>Thanks, Maya. That&rsquo;s all&nbsp;10.</h3>
        <p>Your answers go to the company with your name on them, next to everyone else&rsquo;s. Stephanie will email you when your payment is on its&nbsp;way.</p>
        <a className="btn fr-btn" href={`/front-row/preview/answers${recorded ? '?recorded=1' : ''}`}>
          See what the company&nbsp;sees
        </a>
      </div>
    )
  }

  return (
    <form className="ld-a" ref={form} onSubmit={submit} noValidate>
      <div className="ld-side">
        <p className="ld-count" role="status">
          {count} of 10 answered
        </p>
        <div className="ld-bar" aria-hidden="true">
          <i style={{ width: `${count * 10}%` }} />
        </div>
        <div className="fr-know">
          <p>
            <b>{recorded ? 'Stop the recording before you answer.' : 'Answer as you go if that’s easier.'}</b> You can change anything until you send&nbsp;it.
          </p>
          <p>
            <b>A sentence or two is plenty.</b> Say what you really think. You&rsquo;re paid the same either&nbsp;way.
          </p>
          <p>
            <b>Your name is on these.</b> You&rsquo;re speaking for yourself, so leave out anything private about your employer or a real&nbsp;candidate.
          </p>
        </div>
      </div>
      <div>
        <ol className="ld-q">
          {ASKED.map((q, i) => (
            <li key={q}>
              <Field
                id={`ld-${i}`}
                label={
                  <>
                    <b>{i + 1}</b>
                    <span>{q}</span>
                  </>
                }
                error={bad.includes(i) && <>Write a sentence, even if it&rsquo;s a short&nbsp;one.</>}
              >
                <textarea
                  id={`ld-${i}`}
                  className="fr-in is-short"
                  maxLength={1200}
                  value={answers[i]}
                  onChange={(e) => {
                    setAnswers(answers.map((a, n) => (n === i ? e.target.value : a)))
                    if (e.target.value.trim()) setBad((l) => l.filter((n) => n !== i))
                  }}
                  {...errorProps(`ld-${i}`, bad.includes(i))}
                />
              </Field>
            </li>
          ))}
        </ol>
        <button type="submit" className="btn fr-btn" style={{ marginTop: 36 }}>
          Send my 10 answers
        </button>
      </div>
    </form>
  )
}
