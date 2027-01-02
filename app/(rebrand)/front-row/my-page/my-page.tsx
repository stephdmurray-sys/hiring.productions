'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { SIGN_IN_PATH, TERMS_PATH, firstName } from '@/lib/front-row-options'
import { TERMS, termsText } from '@/lib/front-row-terms'
import type { MemberView, Stage } from '@/lib/front-row-member'
import { sendForm } from '../field'
import { Pass } from '../pass'
import { TermsList } from '../terms-list'

/** Both the server and the browser write the same date, whatever zone either is in. */
const date = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Los_Angeles' })

const STATE: Record<Stage, string> = { review: 'In review', call: 'In review', terms: 'You’re in', member: 'Member' }

/** Where a talent leader sees how their application is going, agrees to the terms and, later, finds the tools they're offered. */
export function MyPage({
  me,
  agree = () => sendForm('/api/front-row/terms', { version: TERMS.version, text: termsText(), confirmed: TERMS.confirm.length }),
  signOut = async () => {
    await fetch('/api/front-row/sign-out', { method: 'POST' }).catch(() => null)
    window.location.assign(SIGN_IN_PATH)
  },
}: {
  me: MemberView
  agree?: () => Promise<string>
  signOut?: () => Promise<void>
}) {
  // Agreeing changes the page in place, so the pass says Member right away.
  const [agreed, setAgreed] = useState('')
  const stage: Stage = agreed ? 'member' : me.stage
  const agreedAt = agreed || me.agreedAt
  const inNow = stage === 'terms' || stage === 'member'
  const first = firstName(me.name)

  const opening: Record<Stage, { h1: ReactNode; dek: ReactNode; button?: ReactNode }> = {
    review: {
      h1: <>Hi {first}.<br />You&rsquo;re in&nbsp;review.</>,
      dek: <>You&rsquo;ll get an email with the answer, whether it&rsquo;s a yes or a no. You might be invited to a 15 minute call&nbsp;first.</>,
    },
    call: {
      h1: <>Hi {first}.<br />Let&rsquo;s set up a&nbsp;call.</>,
      dek: <>Stephanie would like to talk with you for 15 minutes before she decides. Bring your questions too. If you already picked a time, you&rsquo;re all&nbsp;set.</>,
      button: me.callUrl && (
        <a className="btn fr-btn is-white" href={me.callUrl} target="_blank" rel="noopener noreferrer">
          Pick a time
        </a>
      ),
    },
    terms: {
      h1: me.agreedVersion ? <>Hi {first}.<br />The terms have&nbsp;changed.</> : <>You&rsquo;re in,&nbsp;{first}.</>,
      dek: me.agreedVersion ? <>Read the new ones and agree to them before your next&nbsp;tool.</> : <>One thing left. Read the terms and agree to them, and you&rsquo;re a&nbsp;member.</>,
      button: (
        <a className="btn fr-btn is-white" href="#terms">
          Read the terms
        </a>
      ),
    },
    member: {
      h1: <>Welcome to The Front Row,&nbsp;{first}.</>,
      dek: <>You&rsquo;re a member now. When a company brings a tool that fits your background, it shows up on this page and you&rsquo;ll get an email about&nbsp;it.</>,
    },
  }
  const now = opening[stage]

  const steps: { title: string; state: string; now?: boolean }[] = [
    { title: 'You applied', state: date(me.appliedAt) },
    ...(stage === 'call' ? [{ title: '15 minute call', state: 'Pick a time', now: true }] : []),
    { title: 'The answer', state: inNow ? 'Yes' : stage === 'call' ? 'After your call' : 'In review', now: stage === 'review' },
    { title: stage === 'member' ? 'You agreed to the terms' : 'You agree to the terms', state: stage === 'member' ? date(agreedAt) : inNow ? 'Your turn' : 'If it’s a yes', now: stage === 'terms' },
  ]

  return (
    <div data-clarity-mask="true">
      <section className="fr-thx">
        <div className="wrap">
          <div>
            <h1 tabIndex={-1} id="fr-me" role={agreed ? 'status' : undefined}>
              {now.h1}
            </h1>
            <p className="fr-dek">{now.dek}</p>
            {now.button}
          </div>
          <Pass name={me.name} sub={me.level} state={STATE[stage]} member={inNow} />
        </div>
      </section>

      {stage === 'member' && (
        <section className="wrap fr-sec fr-split">
          <h2>Your&nbsp;tools</h2>
          <p className="fr-who">
            <>For each tool, you&rsquo;ll see what it is, how long it takes and what it pays. Then you say yes or no, right&nbsp;here.</>
          </p>
        </section>
      )}

      <section className="wrap fr-sec fr-split">
        <h2>Where you&nbsp;stand</h2>
        <ol className="fr-steps">
          {steps.map((s) => (
            <li key={s.title} className={s.now ? 'is-now' : undefined} aria-current={s.now ? 'step' : undefined}>
              <b>{s.title}</b>
              <span>{s.state}</span>
            </li>
          ))}
        </ol>
      </section>

      {stage === 'terms' && (
        <section className="wrap fr-sec" id="terms">
          <h2>The terms, in plain&nbsp;words</h2>
          <TermsList />
          <Agree
            label={me.agreedVersion ? 'Agree to the new terms' : 'Agree and join'}
            agree={agree}
            onDone={() => {
              setAgreed(new Date().toISOString())
              window.scrollTo({ top: 0 })
              requestAnimationFrame(() => document.getElementById('fr-me')?.focus({ preventScroll: true }))
            }}
          />
        </section>
      )}

      {stage === 'terms' && (
        <section className="wrap fr-sec fr-split">
          <h2>Your&nbsp;tools</h2>
          <p className="fr-who">Tools show up here once you&rsquo;ve agreed to the&nbsp;terms.</p>
        </section>
      )}

      {stage !== 'terms' && (
        <section className="wrap fr-sec fr-split">
          <h2>The&nbsp;terms</h2>
          <p className="fr-who">
            {stage === 'member' ? <>You agreed to these on {date(agreedAt)}. You can read them again any&nbsp;time. </> : <>If you get in, you&rsquo;ll agree to these right here. You can read them&nbsp;now. </>}
            <a className="fr-tl" href={TERMS_PATH}>
              Read the full&nbsp;terms
            </a>
          </p>
        </section>
      )}

      <div className="wrap fr-me-end">
        <div className="fr-out">
          <p>
            Need to change something or want to leave? Email{' '}
            <a className="fr-tl" href="mailto:hello@hiring.productions?subject=The%20Front%20Row">
              hello@hiring.productions
            </a>
          </p>
          <button type="button" onClick={() => void signOut()}>
            Sign out
          </button>
        </div>
      </div>
    </div>
  )
}

function Agree({ label, agree, onDone }: { label: string; agree: () => Promise<string>; onDone: () => void }) {
  const [ticked, setTicked] = useState<boolean[]>(TERMS.confirm.map(() => false))
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState('')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return
    const missing = ticked.indexOf(false)
    if (missing >= 0) {
      setProblem('Check both boxes to agree.')
      e.currentTarget.querySelectorAll('input')[missing].focus()
      return
    }
    setSending(true)
    setProblem('')
    const why = await agree()
    if (why === 'signed-out') return window.location.assign(SIGN_IN_PATH)
    if (!why) return onDone()
    setProblem(why)
    setSending(false)
  }

  return (
    <form className="fr-agree" method="post" onSubmit={submit} noValidate>
      {TERMS.confirm.map((c, i) => (
        <label key={c} className={problem && !ticked[i] ? 'is-bad' : undefined}>
          <input
            type="checkbox"
            checked={ticked[i]}
            aria-describedby={problem && !ticked[i] ? 'fr-agree-e' : undefined}
            onChange={(e) => {
              setTicked(ticked.map((t, j) => (j === i ? e.target.checked : t)))
              setProblem('')
            }}
          />
          {c}
        </label>
      ))}
      {problem && (
        <p className="fr-err" id="fr-agree-e" role="alert">
          {problem}
        </p>
      )}
      <button type="submit" className="btn fr-btn" disabled={sending}>
        {sending ? 'Saving...' : label}
      </button>
    </form>
  )
}
