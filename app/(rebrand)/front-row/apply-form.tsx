'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { EMPLOYER_ANSWERS, LEVELS, MAX_TOOLS, addTools, isEmail, isLinkedIn, isName, isWebAddress } from '@/lib/front-row-options'
import { Field, errorProps, sendForm } from './field'
import { Pass } from './pass'

const EMPTY = { name: '', email: '', linkedin: '', portfolio: '', level: '', hires: '', tools: [] as string[], why: '', employer: '', vendor: '', vendorName: '' }
type Answers = typeof EMPTY
type Key = keyof Answers

/** In page order, so the first problem gets the cursor. */
const CHECKS: [Key, (a: Answers) => boolean][] = [
  ['name', (a) => isName(a.name.trim())],
  ['email', (a) => isEmail(a.email.trim())],
  ['linkedin', (a) => isLinkedIn(a.linkedin.trim())],
  ['portfolio', (a) => !a.portfolio.trim() || isWebAddress(a.portfolio.trim())],
  ['level', (a) => !!a.level],
  ['hires', (a) => a.hires.trim().length >= 3],
  ['tools', (a) => a.tools.length > 0],
  ['why', (a) => a.why.trim().length >= 20],
  ['employer', (a) => !!a.employer],
  ['vendor', (a) => !!a.vendor],
]

const EMPLOYER_NOTE: Record<string, string> = {
  'I need to check': 'You can still apply. If you get in, you’ll confirm it when you agree to the\u00a0terms.',
  No: 'You can still apply, but you’d need your employer’s okay before you could\u00a0join.',
}

export function ApplyForm() {
  const [a, setA] = useState<Answers>(EMPTY)
  const [bad, setBad] = useState<Key[]>([])
  const [typing, setTyping] = useState('')
  const [said, setSaid] = useState('')
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState('')
  const form = useRef<HTMLFormElement>(null)

  // Pressing Back from the thank-you page can bring this page back exactly as it was left.
  useEffect(() => {
    const back = (e: PageTransitionEvent) => e.persisted && setSending(false)
    window.addEventListener('pageshow', back)
    return () => window.removeEventListener('pageshow', back)
  }, [])

  /** Saves an answer. A question that was marked wrong clears as soon as it's right. */
  function put(change: Partial<Answers>): Answers {
    const next = { ...a, ...change }
    setA(next)
    setBad((list) => list.filter((k) => !CHECKS.find(([key]) => key === k)![1](next)))
    return next
  }

  function takeTools(): Answers {
    const tools = addTools(a.tools, typing)
    const added = tools.slice(a.tools.length)
    setTyping('')
    if (!added.length) return a
    setSaid(`Added ${added.join(', ')}`)
    return put({ tools })
  }

  function removeTool(tool: string) {
    put({ tools: a.tools.filter((t) => t !== tool) })
    setSaid(`Removed ${tool}`)
    focus('tools')
  }

  const focus = (k: Key) => form.current?.querySelector<HTMLElement>(`#fr-${k}, [name="${k}"]`)?.focus()

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (sending) return
    // A tool typed but not added yet still counts.
    const now = takeTools()
    const wrong = CHECKS.filter(([, ok]) => !ok(now)).map(([k]) => k)
    setBad(wrong)
    setProblem('')
    if (wrong.length) {
      focus(wrong[0])
      return
    }
    setSending(true)
    const error = await sendForm('/api/front-row/apply', now)
    if (error) {
      setProblem(error)
      setSending(false)
      return
    }
    try {
      sessionStorage.setItem('front-row', JSON.stringify({ name: now.name.trim(), level: now.level, email: now.email.trim() }))
    } catch {
      // The thank-you page still works without it.
    }
    window.location.assign('/front-row/thanks')
  }

  const text = (k: 'name' | 'email' | 'linkedin' | 'portfolio' | 'hires') => ({
    id: `fr-${k}`,
    name: k,
    className: 'fr-in',
    value: a[k],
    onChange: (e: { target: { value: string } }) => put({ [k]: e.target.value }),
    ...errorProps(`fr-${k}`, bad.includes(k)),
  })
  const name = a.name.trim()

  return (
    // What people type here also shows outside the boxes (the pass, the tools), so it's masked from session recordings.
    <div className="fr-apply" data-clarity-mask="true">
      <form className="fr-form" method="post" ref={form} onSubmit={submit} noValidate>
        <div className="fr-two">
          <Field id="fr-name" label="Your name" error={bad.includes('name') && 'Add your name.'}>
            <input {...text('name')} autoComplete="name" maxLength={60} />
          </Field>
          <Field id="fr-email" label="Your email" error={bad.includes('email') && <>Add an email Stephanie can write back&nbsp;to.</>}>
            <input {...text('email')} type="email" autoComplete="email" maxLength={120} />
          </Field>
        </div>
        <Field id="fr-linkedin" label="Your LinkedIn profile" error={bad.includes('linkedin') && <>Paste the link to your own profile. It has linkedin.com/in/ in&nbsp;it.</>}>
          <input {...text('linkedin')} inputMode="url" autoCapitalize="none" placeholder="linkedin.com/in/yourname" maxLength={200} />
        </Field>
        <Field
          id="fr-portfolio"
          label="Your RepVera profile or portfolio"
          hint={<>Only if you have&nbsp;one.</>}
          error={bad.includes('portfolio') && <>Paste the web address, or leave this&nbsp;empty.</>}
        >
          <input {...text('portfolio')} inputMode="url" autoCapitalize="none" placeholder="repvera.com/u/yourname" maxLength={200} />
        </Field>
        <Field id="fr-level" label="What’s the highest level you’ve held in hiring?" error={bad.includes('level') && <>Pick the closest&nbsp;one.</>}>
          <select id="fr-level" name="level" className="fr-in" value={a.level} onChange={(e) => put({ level: e.target.value })} {...errorProps('fr-level', bad.includes('level'))}>
            <option value="">Pick one</option>
            {LEVELS.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </Field>

        <Field
          id="fr-hires"
          label="What kind of hiring do you do?"
          hint={<>If you get in, a company sees this and your level instead of your&nbsp;name.</>}
          error={bad.includes('hires') && <>Add the kind of people you&nbsp;hire.</>}
        >
          <input {...text('hires')} autoComplete="off" placeholder="Nurses, engineers, store teams" maxLength={80} />
        </Field>

        <Field
          id="fr-tools"
          label="Which hiring tools do you have experience with?"
          hint={<>Type the name of one, press Enter, then type the&nbsp;next.</>}
          error={bad.includes('tools') && <>Add at least one tool you&rsquo;ve&nbsp;used.</>}
        >
          <div className="fr-adder">
            <input
              id="fr-tools"
              className="fr-in"
              value={typing}
              autoComplete="off"
              enterKeyHint="enter"
              maxLength={200}
              disabled={a.tools.length >= MAX_TOOLS}
              onChange={(e) => setTyping(e.target.value)}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ',') && !e.nativeEvent.isComposing) {
                  e.preventDefault()
                  takeTools()
                }
              }}
              {...errorProps('fr-tools', bad.includes('tools'))}
            />
            <button
              type="button"
              className="fr-add"
              onClick={() => {
                takeTools()
                focus('tools')
              }}
            >
              Add
            </button>
          </div>
          {a.tools.length > 0 && (
            <ul className="fr-tags" aria-label="Tools you added">
              {a.tools.map((t) => (
                <li key={t}>
                  <span>{t}</span>
                  <button type="button" aria-label={`Remove ${t}`} onClick={() => removeTool(t)}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                      <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="sr-only" role="status">
            {said}
          </p>
        </Field>

        <Field
          id="fr-why"
          label="Why should you be chosen?"
          hint={<>Tell Stephanie what you&rsquo;ve done with those tools and what a company would learn from&nbsp;you.</>}
          error={bad.includes('why') && <>Write a sentence or two about why you&rsquo;re a good&nbsp;pick.</>}
        >
          <textarea id="fr-why" name="why" className="fr-in" maxLength={1200} value={a.why} onChange={(e) => put({ why: e.target.value })} {...errorProps('fr-why', bad.includes('why'))} />
        </Field>

        <fieldset className={`fr-f${bad.includes('employer') ? ' is-bad' : ''}`}>
          <legend>Does your employer allow paid outside work?</legend>
          <div className="fr-opts">
            {EMPLOYER_ANSWERS.map((o) => (
              <label key={o.value}>
                <input type="radio" name="employer" value={o.value} checked={a.employer === o.value} onChange={() => put({ employer: o.value })} {...errorProps('fr-employer', bad.includes('employer'))} />
                {o.label}
              </label>
            ))}
          </div>
          {EMPLOYER_NOTE[a.employer] && <p className="fr-say">{EMPLOYER_NOTE[a.employer]}</p>}
          {bad.includes('employer') && (
            <p className="fr-err" id="fr-employer-e">
              Pick one. &ldquo;I need to check&rdquo; is&nbsp;fine.
            </p>
          )}
        </fieldset>

        <fieldset className={`fr-f${bad.includes('vendor') ? ' is-bad' : ''}`}>
          <legend>Do you work for, advise or own part of a company that sells hiring tools?</legend>
          <div className="fr-opts">
            {['No', 'Yes'].map((v) => (
              <label key={v}>
                <input type="radio" name="vendor" value={v} checked={a.vendor === v} onChange={() => put({ vendor: v })} {...errorProps('fr-vendor', bad.includes('vendor'))} />
                {v}
              </label>
            ))}
          </div>
          {a.vendor === 'Yes' && (
            <div className="fr-which">
              <label htmlFor="fr-vendorName">Which one?</label>
              <input id="fr-vendorName" className="fr-in" maxLength={120} value={a.vendorName} onChange={(e) => put({ vendorName: e.target.value })} />
              <p className="fr-say">You can still apply, but Stephanie can&rsquo;t add anyone who works with a company that sells hiring&nbsp;tools.</p>
            </div>
          )}
          {bad.includes('vendor') && (
            <p className="fr-err" id="fr-vendor-e">
              Pick yes or&nbsp;no.
            </p>
          )}
        </fieldset>

        <div>
          <button type="submit" className="btn fr-btn" disabled={sending}>
            {sending ? 'Sending...' : 'Send my application'}
          </button>
          {problem && (
            <p className="fr-err" role="alert" style={{ marginTop: 20 }}>
              {problem}
            </p>
          )}
        </div>
        <p className="fr-fine">
          Stephanie uses your answers to decide and to write back to you. A company only sees who you are if you say yes to its tool, and it doesn&rsquo;t see this&nbsp;form.
        </p>
      </form>
      <div className="fr-side">
        <Pass name={name || 'Your name'} sub={a.level || 'Your level'} state={name ? 'Not sent yet' : ''} blank={!name} />
        <p>It turns purple if she says&nbsp;yes.</p>
      </div>
    </div>
  )
}
