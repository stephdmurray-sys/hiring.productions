'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Field, errorProps } from '../../field'
import { ASKED, LEADERS } from '../project'

/** The company's 10 questions and a box for each. Maya's answers are filled in so you can press through it. */
export function AnswerForm() {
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
        <h3>Thanks, Maya. We have your&nbsp;answers.</h3>
        <p>We&rsquo;ll email you when your payment is on its&nbsp;way.</p>
        <a className="btn fr-btn" href="/front-row/preview/answers">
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
          <p>Write a sentence or two for each one. You can edit your answers until you send&nbsp;them.</p>
          <p>The company sees your name with your answers and&nbsp;comments. Please leave out private information about your employer or real&nbsp;candidates.</p>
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
                error={bad.includes(i) && <>Add an&nbsp;answer.</>}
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
