'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { FRONT_ROW_PRICE, MAX_TRIES, MAX_TRY_LENGTH, QUESTIONS, RECORDING_PRICE, WITH_RECORDING, firstName, isEmail, isName, isQuestion, isWebAddress } from '@/lib/front-row-options'
import { Field, errorProps, sendForm } from '../field'

const NO_TRIES: string[] = Array(MAX_TRIES).fill('')
const TRY_HINTS = ['Book an interview with three people', 'Move that interview to another day', 'Find out who hasn’t replied yet']

const EMPTY = { name: '', email: '', phone: '', tool: '', website: '', does: '' }
type Answers = typeof EMPTY
type Key = keyof Answers

const CHECKS: [Key, (a: Answers) => boolean][] = [
  ['tool', (a) => !!a.tool.trim()],
  ['website', (a) => isWebAddress(a.website.trim())],
  ['does', (a) => a.does.trim().length >= 10],
  ['name', (a) => isName(a.name.trim())],
  ['email', (a) => isEmail(a.email.trim())],
]

/** `demo` is the preview page: it checks the form the same way and saves nothing. */
export function CompanyForm({ demo = false }: { demo?: boolean }) {
  const [a, setA] = useState<Answers>(EMPTY)
  const [bad, setBad] = useState<Key[]>([])
  const [questions, setQuestions] = useState(QUESTIONS)
  const [tries, setTries] = useState(NO_TRIES)
  const [recording, setRecording] = useState(false)
  const [badQuestions, setBadQuestions] = useState<number[]>([])
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState('')
  const [done, setDone] = useState<(Answers & { recording: boolean }) | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const thanks = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!done) return
    thanks.current?.focus({ preventScroll: true })
    thanks.current?.scrollIntoView({ block: 'center' })
  }, [done])

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (sending) return
    const wrong = CHECKS.filter(([, ok]) => !ok(a)).map(([k]) => k)
    const wrongQuestions = questions.flatMap((q, i) => (isQuestion(q) ? [] : [i]))
    setBad(wrong)
    setBadQuestions(wrongQuestions)
    setProblem('')
    if (wrong.length || wrongQuestions.length) {
      form.current?.querySelector<HTMLElement>(wrongQuestions.length ? `#co-q${wrongQuestions[0]}` : `#co-${wrong[0]}`)?.focus()
      return
    }
    setSending(true)
    const error = demo ? '' : await sendForm('/api/front-row/company', { ...a, questions, tries, recording })
    setSending(false)
    if (error) {
      setProblem(error)
      return
    }
    setDone({ ...a, recording })
    setA(EMPTY)
    setQuestions(QUESTIONS)
    setTries(NO_TRIES)
    setRecording(false)
  }

  if (done) {
    return (
      <div className="fr-done" ref={thanks} tabIndex={-1} data-clarity-mask="true">
        <h3>
          Thanks, {firstName(done.name)}. Stephanie has {done.tool.trim()}.
        </h3>
        <p>
          She&rsquo;ll email {done.email.trim()} to say if it&rsquo;s a fit. It&rsquo;s {done.recording ? `${WITH_RECORDING} with the recordings` : FRONT_ROW_PRICE} if you both say yes, and you haven&rsquo;t been charged&nbsp;anything.
        </p>
        {demo ? (
          <a className="btn fr-btn" href="/front-row/preview/questions">
            See what Stephanie&nbsp;sees
          </a>
        ) : (
          <button type="button" className="btn fr-btn" onClick={() => setDone(null)}>
            Submit another tool
          </button>
        )}
      </div>
    )
  }

  const box = (k: Key) => ({
    id: `co-${k}`,
    name: k,
    value: a[k],
    onChange: (e: { target: { value: string } }) => {
      const next = { ...a, [k]: e.target.value }
      setA(next)
      setBad((list) => list.filter((x) => !CHECKS.find(([key]) => key === x)![1](next)))
    },
    ...errorProps(`co-${k}`, bad.includes(k)),
  })

  return (
    <form className="fr-form" method="post" ref={form} onSubmit={submit} noValidate>
      <fieldset className="fr-f">
        <legend>
          Your 10 questions
          <span className="fr-hint">
            Keep them, change them or write your own. A question can&rsquo;t push for an answer or ask for private information about someone&rsquo;s&nbsp;employer.
          </span>
        </legend>
        <ol className="fr-qs">
          {questions.map((q, i) => {
            const wrong = badQuestions.includes(i)
            const put = (v: string) => {
              setQuestions(questions.map((x, n) => (n === i ? v : x)))
              if (isQuestion(v)) setBadQuestions((list) => list.filter((n) => n !== i))
            }
            return (
              <li key={i} className={wrong ? 'is-bad' : undefined}>
                <textarea
                  id={`co-q${i}`}
                  className="fr-in"
                  aria-label={`Question ${i + 1}`}
                  rows={1}
                  maxLength={200}
                  value={q}
                  onChange={(e) => put(e.target.value.replace(/\n/g, ' '))}
                  {...errorProps(`co-q${i}`, wrong)}
                />
                {wrong && (
                  <p className="fr-err" id={`co-q${i}-e`}>
                    Write a question here, or put ours&nbsp;back.
                  </p>
                )}
                {q !== QUESTIONS[i] && (
                  <button type="button" onClick={() => put(QUESTIONS[i])} aria-label={`Put our question ${i + 1} back`}>
                    Put ours back
                  </button>
                )}
              </li>
            )
          })}
        </ol>
      </fieldset>
      <fieldset className="fr-f">
        <legend>
          Up to three things to try <span className="fr-opt">(optional)</span>
          <span className="fr-hint">
            Leaders look around on their own for 10 minutes before they see this. Put the one you care about most&nbsp;first.
          </span>
        </legend>
        <ol className="fr-qs">
          {tries.map((t, i) => (
            <li key={i}>
              <input
                className="fr-in"
                aria-label={`Thing to try ${i + 1}`}
                autoComplete="off"
                maxLength={MAX_TRY_LENGTH}
                placeholder={TRY_HINTS[i]}
                value={t}
                onChange={(e) => setTries(tries.map((x, n) => (n === i ? e.target.value : x)))}
              />
            </li>
          ))}
        </ol>
      </fieldset>
      <div className="fr-two">
        <Field id="co-tool" label="Name of your tool" error={bad.includes('tool') && <>Add the tool&rsquo;s&nbsp;name.</>}>
          <input {...box('tool')} className="fr-in" autoComplete="off" maxLength={60} />
        </Field>
        <Field id="co-website" label="Website" error={bad.includes('website') && <>Add the web&nbsp;address.</>}>
          <input {...box('website')} className="fr-in" inputMode="url" autoCapitalize="none" placeholder="example.com" maxLength={200} />
        </Field>
      </div>
      <Field id="co-does" label="What does it do?" hint={<>One sentence is plenty. Leaders read it before they say&nbsp;yes.</>} error={bad.includes('does') && <>Write a sentence about what it&nbsp;does.</>}>
        <textarea {...box('does')} className="fr-in is-short" maxLength={600} />
      </Field>
      <div className="fr-two">
        <Field id="co-name" label="Your name" error={bad.includes('name') && 'Add your name.'}>
          <input {...box('name')} className="fr-in" autoComplete="name" maxLength={60} />
        </Field>
        <Field id="co-email" label="Your work email" error={bad.includes('email') && <>Add an email Stephanie can write back&nbsp;to.</>}>
          <input {...box('email')} className="fr-in" type="email" autoComplete="email" maxLength={120} />
        </Field>
      </div>
      <Field
        id="co-phone"
        label={
          <>
            Your phone number <span className="fr-opt">(optional)</span>
          </>
        }
      >
        <input {...box('phone')} className="fr-in" type="tel" autoComplete="tel" maxLength={40} />
      </Field>
      <label className="fr-rec">
        <input type="checkbox" checked={recording} onChange={(e) => setRecording(e.target.checked)} />
        <span>
          <b>Add the recordings for {RECORDING_PRICE}&nbsp;more</b>
          <span>
            You watch each leader&rsquo;s screen and hear what they&rsquo;re thinking while they use your tool. Every leader who takes part has agreed to be&nbsp;recorded.
          </span>
        </span>
      </label>
      <div>
        <button type="submit" className="btn fr-btn" disabled={sending}>
          {sending ? 'Sending...' : 'Submit my questions'}
        </button>
        {problem && (
          <p className="fr-err" role="alert" style={{ marginTop: 20 }}>
            {problem}
          </p>
        )}
      </div>
      <p className="fr-fine">Stephanie may email or call you about your tool and The Front Row. Submitting doesn&rsquo;t commit you to anything, and you won&rsquo;t be&nbsp;charged.</p>
    </form>
  )
}
