'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { STAGES, firstName, isEmail, isName, isWebAddress } from '@/lib/front-row-options'
import { Field, errorProps, sendForm } from '../field'

const EMPTY = { name: '', email: '', phone: '', tool: '', website: '', does: '', stage: '', ask: '' }
type Answers = typeof EMPTY
type Key = keyof Answers

const CHECKS: [Key, (a: Answers) => boolean][] = [
  ['name', (a) => isName(a.name.trim())],
  ['email', (a) => isEmail(a.email.trim())],
  ['tool', (a) => !!a.tool.trim()],
  ['website', (a) => isWebAddress(a.website.trim())],
  ['does', (a) => a.does.trim().length >= 10],
  ['stage', (a) => !!a.stage],
  ['ask', (a) => a.ask.trim().length >= 5],
]

export function CompanyForm() {
  const [a, setA] = useState<Answers>(EMPTY)
  const [bad, setBad] = useState<Key[]>([])
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState('')
  const [done, setDone] = useState<Answers | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const thanks = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!done) return
    thanks.current?.focus({ preventScroll: true })
    thanks.current?.scrollIntoView({ block: 'nearest' })
  }, [done])

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (sending) return
    const wrong = CHECKS.filter(([, ok]) => !ok(a)).map(([k]) => k)
    setBad(wrong)
    setProblem('')
    if (wrong.length) {
      form.current?.querySelector<HTMLElement>(`#co-${wrong[0]}`)?.focus()
      return
    }
    setSending(true)
    const error = await sendForm('/api/front-row/company', a)
    setSending(false)
    if (error) {
      setProblem(error)
      return
    }
    setDone(a)
    setA(EMPTY)
  }

  if (done) {
    return (
      <div className="fr-done" ref={thanks} tabIndex={-1} data-clarity-mask="true">
        <h3>
          Thanks, {firstName(done.name)}. Stephanie has {done.tool.trim()}.
        </h3>
        <p>
          She&rsquo;ll email {done.email.trim()} to say if it&rsquo;s a fit and what it costs. Nothing is charged until you say&nbsp;yes.
        </p>
        <button type="button" className="btn fr-btn" onClick={() => setDone(null)}>
          Submit another tool
        </button>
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
      <div className="fr-two">
        <Field id="co-tool" label="Name of the tool" error={bad.includes('tool') && <>Add the tool&rsquo;s&nbsp;name.</>}>
          <input {...box('tool')} className="fr-in" autoComplete="off" maxLength={60} />
        </Field>
        <Field id="co-website" label="Website" error={bad.includes('website') && <>Add the web&nbsp;address.</>}>
          <input {...box('website')} className="fr-in" inputMode="url" autoCapitalize="none" placeholder="example.com" maxLength={200} />
        </Field>
      </div>
      <Field id="co-does" label="What does it do?" hint={<>One or two sentences is&nbsp;plenty.</>} error={bad.includes('does') && <>Write a sentence about what it&nbsp;does.</>}>
        <textarea {...box('does')} className="fr-in is-short" maxLength={600} />
      </Field>
      <Field id="co-stage" label="How far along is it?" error={bad.includes('stage') && <>Pick the closest&nbsp;one.</>}>
        <select {...box('stage')} className="fr-in">
          <option value="">Pick one</option>
          {STAGES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field id="co-ask" label="What do you most want to find out?" error={bad.includes('ask') && <>Tell her one thing you want to find&nbsp;out.</>}>
        <textarea {...box('ask')} className="fr-in is-short" maxLength={600} placeholder="Would a recruiter switch to it? Is the setup too long?" />
      </Field>
      <div>
        <button type="submit" className="btn fr-btn" disabled={sending}>
          {sending ? 'Sending...' : 'Submit my tool'}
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
