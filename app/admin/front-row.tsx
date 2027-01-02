'use client'

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { leaderEmail } from '@/lib/front-row-email'
import { TERMS } from '@/lib/front-row-terms'
import { FRONT_ROW, bookingLink, firstName, type Company, type Decision, type Leader, type LeaderDecision } from '@/lib/front-row-options'
import { LoadError, day, load, webLink } from './inbox'

/**
 * The Front Row on the dashboard: who applied and which companies sent a
 * tool (Stephanie, Dec 31, 2026: "I'll review their background and determine
 * adding"). She can also ask someone to a 15 minute call first (Jan 1, 2027:
 * "should I schedule a time to meet with them?"). The buttons only sort the
 * list. The email goes out when she presses Send, and it's the one she's
 * looking at.
 */

interface Lists {
  leaders: Leader[]
  companies: Company[]
  /** The booking link she used last. */
  callUrl: string
}

/** Where the lists come from and where a change goes. The preview page passes made-up people instead. */
export interface FrontRowApi {
  load: () => Promise<Lists | null>
  change: (body: Record<string, unknown>, method?: 'PATCH' | 'POST') => Promise<Record<string, unknown>>
}

class Refused extends Error {}

const live: FrontRowApi = {
  load: () => load<Lists>('/api/admin/front-row'),
  async change(body, method = 'PATCH') {
    const res = await fetch('/api/admin/front-row', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (res.status === 401) window.location.href = '/admin/sign-in'
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) throw new Refused(String(json.error ?? res.status))
    return json
  },
}

const SORTED: Record<'call' | 'yes' | 'no', string> = { call: 'call', yes: 'accepted', no: 'declined' }

export function FrontRow({ api = live }: { api?: FrontRowApi }) {
  const [leaders, setLeaders] = useState<Leader[] | null>(null)
  const [companies, setCompanies] = useState<Company[]>([])
  const [callUrl, setCallUrl] = useState('')
  const [failed, setFailed] = useState(false)
  const [said, setSaid] = useState('')
  const [problem, setProblem] = useState('')

  const refresh = useCallback(async () => {
    setFailed(false)
    try {
      const json = await api.load()
      if (json) {
        setLeaders(json.leaders)
        setCompanies(json.companies)
        setCallUrl(json.callUrl)
      }
    } catch {
      setFailed(true)
    }
  }, [api])

  useEffect(() => {
    void refresh()
  }, [refresh])

  async function decideLeader(p: Leader, decision: LeaderDecision) {
    setSaid('')
    setProblem('')
    try {
      const json = await api.change({ kind: 'leader', id: p.id, decision, submittedAt: p.submittedAt })
      // Undo can land on "call" instead of "new", when the invite already went out.
      const now = (json.decision as LeaderDecision | undefined) ?? decision
      setLeaders((l) => (l ?? []).map((x) => (x.id === p.id ? { ...x, decision: now } : x)))
      if (decision === 'new') setSaid(`${p.name} is back ${now === 'call' ? 'in the call list' : 'on the list'}.`)
      else setSaid(`${p.name} is in the ${SORTED[decision]} list below. Nothing has been sent yet.`)
    } catch (e) {
      if (e instanceof Refused && e.message === 'changed') {
        await refresh()
        setProblem(`${p.name} sent the form again, so the list now shows the newest answers. Read them, then decide.`)
        return
      }
      setProblem(`${p.name} didn’t save. Try that again.`)
    }
  }

  async function decideCompany(c: Company, decision: Decision) {
    setSaid('')
    setProblem('')
    try {
      await api.change({ kind: 'company', id: c.id, decision })
      setCompanies((l) => l.map((x) => (x.id === c.id ? { ...x, decision } : x)))
      setSaid(decision === 'new' ? `${c.tool} is back on the list.` : `${c.tool} moved to Already decided. They’re expecting an email from you.`)
    } catch {
      setProblem(`${c.tool} didn’t save. Try that again.`)
    }
  }

  async function send(leader: Leader, line: string, url: string): Promise<string> {
    const call = leader.decision === 'call'
    setSaid('')
    setProblem('')
    try {
      const json = await api.change({ id: leader.id, decision: leader.decision, submittedAt: leader.submittedAt, line, ...(call ? { callUrl: url } : {}) }, 'POST')
      const sentAt = String(json.sentAt)
      setLeaders((l) => (l ?? []).map((x) => (x.id === leader.id ? { ...x, ...(call ? { line: '', callSentAt: sentAt, callUrl: url } : { line, sentAt }) } : x)))
      if (call) setCallUrl(url)
      setSaid(call ? `Your invite went to ${leader.name}. Accept or decline them after you’ve talked.` : `Your email went to ${leader.name}.`)
      return ''
    } catch (e) {
      const why = e instanceof Refused ? e.message : ''
      if (why === 'already-sent' || why === 'changed' || why === 'not-found') {
        await refresh()
        return 'This changed in another window, so nothing was sent from here. Check it and try again.'
      }
      if (why === 'sending') return 'This one is already being sent. Give it a minute, then refresh the page.'
      return 'The email didn’t go through. Try again in a minute.'
    }
  }

  const people = leaders ?? []
  const open = people.filter((p) => p.decision === 'new')
  const call = people.filter((p) => p.decision === 'call')
  const yes = people.filter((p) => p.decision === 'yes')
  const no = people.filter((p) => p.decision === 'no')
  const openCos = companies.filter((c) => c.decision === 'new')
  const doneCos = companies.filter((c) => c.decision !== 'new')
  const have = (level: string) => yes.filter((p) => p.level === level).length

  const person = (p: Leader) => <Person key={p.id} p={p} lastUrl={callUrl} decide={decideLeader} send={send} />

  const messages = (
    <>
      <p className="adm-status" role="status" style={said ? { marginBottom: 16 } : undefined}>
        {said}
      </p>
      {problem && (
        <p className="adm-bad" role="alert" style={{ marginBottom: 16 }}>
          {problem}
        </p>
      )}
    </>
  )

  return (
    <div id="front-row" data-clarity-mask="true" style={{ display: 'grid', gap: 24, scrollMarginTop: 24 }}>
      <section className="adm-box" aria-labelledby="fr-people">
        <div className="adm-head">
          <div>
            <h2 id="fr-people" className="adm-h2">
              {FRONT_ROW}: people who want in{leaders ? ` (${open.length})` : ''}
            </h2>
            <p className="adm-sub">Accept someone, invite them to a call first, or decline. You see the email before anything goes out, and it goes only when you press&nbsp;Send.</p>
          </div>
        </div>
        {messages}
        {failed && <LoadError what="The Front Row" retry={refresh} />}
        {!leaders && !failed && <p className="adm-note">Loading who applied...</p>}
        {leaders && (
          <>
            <p className="adm-have">
              <span>You wanted 3 of each level to&nbsp;start:</span>
              <span>
                Senior managers <b>{have('Senior manager')} of&nbsp;3</b>
              </span>
              <span>
                Directors <b>{have('Director')} of&nbsp;3</b>
              </span>
            </p>
            {open.length === 0 && <p className="adm-empty">Nobody is waiting. New applications show up&nbsp;here.</p>}
            {open.length > 0 && (
              <ul className="adm-list">{open.map(person)}</ul>
            )}
            {call.length > 0 && (
              <details className="adm-fold" open>
                <summary>A call first ({call.length})</summary>
                <ul className="adm-list">{call.map(person)}</ul>
              </details>
            )}
            {yes.length > 0 && (
              <details className="adm-fold" open>
                <summary>You accepted ({yes.length})</summary>
                <ul className="adm-list">{yes.map(person)}</ul>
              </details>
            )}
            {no.length > 0 && (
              <details className="adm-fold" open={no.some((p) => !p.sentAt) || undefined}>
                <summary>You declined ({no.length})</summary>
                <ul className="adm-list">{no.map(person)}</ul>
              </details>
            )}
          </>
        )}
      </section>

      {leaders && (
        <section className="adm-box" aria-labelledby="fr-companies">
          <div className="adm-head">
            <div>
              <h2 id="fr-companies" className="adm-h2">
                {FRONT_ROW}: companies that want in ({openCos.length})
              </h2>
              <p className="adm-sub">Tools companies sent in from the company page. Your answer only sorts this list, and you write to them&nbsp;yourself.</p>
            </div>
          </div>
          {openCos.length === 0 && <p className="adm-empty">Nothing is waiting. New tools show up&nbsp;here.</p>}
          {openCos.length > 0 && (
            <ul className="adm-list">
              {openCos.map((c) => (
                <CompanyRow key={c.id} c={c} decide={decideCompany} />
              ))}
            </ul>
          )}
          {doneCos.length > 0 && (
            <details className="adm-fold" open>
              <summary>Already decided ({doneCos.length})</summary>
              <p className="adm-sub" style={{ marginBottom: 12 }}>
                The form told each of them you&rsquo;d email to say if it&rsquo;s a&nbsp;fit.
              </p>
              <ul className="adm-list">
                {doneCos.map((c) => (
                  <CompanyRow key={c.id} c={c} decide={decideCompany} />
                ))}
              </ul>
            </details>
          )}
        </section>
      )}
    </div>
  )
}

/** The choices for one row, or Undo once it's decided. The first choice is the purple one. */
function Buttons<D extends LeaderDecision>({ name, choices, onPick }: { name: string; choices: [D, string][]; onPick: (d: D | 'new') => Promise<void> }) {
  const [busy, setBusy] = useState(false)
  const pick = async (d: D | 'new') => {
    setBusy(true)
    await onPick(d)
    setBusy(false)
  }
  return (
    <div className="adm-controls adm-two">
      {!choices.length && (
        <button type="button" className="adm-btn" disabled={busy} aria-label={`Undo for ${name}`} onClick={() => pick('new')}>
          Undo
        </button>
      )}
      {choices.map(([d, label], i) => (
        <button key={d} type="button" className={`adm-btn${i ? '' : ' adm-yes'}`} disabled={busy} aria-label={`${label}: ${name}`} onClick={() => pick(d)}>
          {label}
        </button>
      ))}
    </div>
  )
}

/** People type these themselves, so only a plain web address becomes a link. */
function Address({ value }: { value: string }) {
  const href = webLink(value)
  const shown = value.replace(/^https?:\/\/(www\.)?/i, '')
  return href ? (
    <a className="adm-link" href={href} target="_blank" rel="noopener noreferrer nofollow">
      {shown}
    </a>
  ) : (
    <>{shown}</>
  )
}

const Mail = ({ email }: { email: string }) => (
  <a className="adm-link" href={`mailto:${encodeURIComponent(email)}`}>
    {email}
  </a>
)

type Send = (p: Leader, line: string, url: string) => Promise<string>

const YES: [LeaderDecision, string] = ['yes', 'Accept']
const CALL: [LeaderDecision, string] = ['call', 'Invite to a call']
const NO: [LeaderDecision, string] = ['no', 'Decline']

function Person({ p, lastUrl, decide, send }: { p: Leader; lastUrl: string; decide: (p: Leader, d: LeaderDecision) => Promise<void>; send: Send }) {
  // Invited and waiting: what's left is a yes or a no.
  const invited = p.decision === 'call' && !!p.callSentAt
  const unsent = p.decision !== 'new' && !invited && !p.sentAt
  const agreed = p.agreements.find((a) => a.version === TERMS.version)
  const flags = [
    p.employer === 'I need to check' && 'Still has to check with their employer',
    p.employer === 'No' && 'Their employer doesn’t allow paid outside work',
    p.vendor === 'Yes' && `Works with a company that sells hiring tools${p.vendorName ? `: ${p.vendorName}` : ''}`,
  ].filter((f): f is string => !!f)
  const state = p.sentAt ? `Email sent ${day(p.sentAt)}` : invited ? `Invited to a call ${day(p.callSentAt)}` : unsent ? 'Email not sent yet' : `Applied ${day(p.submittedAt)}`

  return (
    <li>
      <div className="adm-tool">
        <div>
          <div className="adm-tool-name">{p.name}</div>
          <p className="adm-meta">
            <span>{p.hires ? `${p.level}, ${p.hires}` : p.level}</span>
            <span className={unsent ? 'adm-wait' : undefined}>{state}</span>
            {p.decision === 'yes' && p.sentAt && <span className={agreed ? undefined : 'adm-wait'}>{agreed ? `Agreed to the terms ${day(agreed.at)}` : 'Hasn’t agreed to the terms yet'}</span>}
          </p>
          <p className="adm-meta">
            <span>{p.tools.join(', ')}</span>
          </p>
        </div>
        {!p.sentAt && <Buttons name={p.name} choices={unsent ? [] : invited ? [YES, NO] : [YES, CALL, NO]} onPick={(d) => decide(p, d)} />}
      </div>
      <p className="adm-why">{p.why}</p>
      <p className="adm-links">
        <Address value={p.linkedin} />
        {p.portfolio && <Address value={p.portfolio} />}
      </p>
      {flags.map((f) => (
        <p key={f} className="adm-flag">
          {f}
        </p>
      ))}
      <details className="adm-fold">
        <summary>Everything {firstName(p.name)} sent</summary>
        <div className="adm-more">
          <dl className="adm-pairs">
            <div>
              <dt>Email</dt>
              <dd>
                <Mail email={p.email} />
              </dd>
            </div>
            <div>
              <dt>Highest level</dt>
              <dd>{p.level}</dd>
            </div>
            <div>
              <dt>Employer allows paid outside work</dt>
              <dd>{p.employer}</dd>
            </div>
            <div>
              <dt>Works with a company that sells hiring tools</dt>
              <dd>{[p.vendor, p.vendorName].filter(Boolean).join(', ')}</dd>
            </div>
            {p.agreements.length > 0 && (
              <div>
                <dt>Terms they agreed to</dt>
                <dd>
                  {p.agreements.map((a) => (
                    <div key={a.version}>
                      Version {a.version}, {new Date(a.at).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })}
                    </div>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </details>
      {unsent && p.decision !== 'new' && <Letter key={p.decision} p={p} decision={p.decision} lastUrl={lastUrl} send={send} />}
      {invited && (
        <details className="adm-fold">
          <summary>Send {firstName(p.name)} a different booking link</summary>
          <Letter key={p.callSentAt} p={p} decision="call" lastUrl={p.callUrl} send={send} />
        </details>
      )}
    </li>
  )
}

/** The email, as it will arrive, with room for a line of hers and the only button that sends it. */
function Letter({ p, decision, lastUrl, send }: { p: Leader; decision: 'call' | 'yes' | 'no'; lastUrl: string; send: Send }) {
  const [line, setLine] = useState(p.line)
  const [url, setUrl] = useState(lastUrl)
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState('')
  const [height, setHeight] = useState(720)
  const frame = useRef<HTMLIFrameElement>(null)
  const id = useId()
  const first = firstName(p.name)
  const call = decision === 'call'
  const again = call && !!p.callSentAt
  const link = bookingLink(url)
  const mail = useMemo(() => leaderEmail(decision, p, line, link), [decision, p, line, link])

  // The whole email shows with no scrolling inside it, also after a phone is turned on its side.
  const fit = useCallback(() => {
    const email = frame.current?.contentDocument?.querySelector('table')
    if (email) setHeight(Math.ceil(email.getBoundingClientRect().height))
  }, [])
  useEffect(() => {
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [fit])

  return (
    <div className="adm-more">
      <div>
        <p className="adm-letter-h">{again ? <>{first} already has an invite with the link&nbsp;below</> : <>Nothing has gone to {first}&nbsp;yet</>}</p>
        <p className="adm-sub">{again ? 'Change the link, and a new invite goes out with it. ' : ''}This is the {call ? 'invite' : decision} they&rsquo;ll&nbsp;get.</p>
      </div>
      {call && (
        <div>
          <label className="adm-label" htmlFor={`${id}-url`}>
            Your 15 minute booking&nbsp;link
          </label>
          <input
            id={`${id}-url`}
            className="adm-field"
            type="url"
            inputMode="url"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            placeholder="https://"
            maxLength={300}
            value={url}
            disabled={sending}
            aria-describedby={`${id}-url-h`}
            onChange={(e) => {
              setUrl(e.target.value)
              setProblem('')
            }}
          />
          <p id={`${id}-url-h`} className={link ? 'adm-note' : 'adm-note adm-need'} style={{ marginTop: 8 }}>
            {link ? <>The button in the email opens this, and it&rsquo;s filled in for you next&nbsp;time.</> : <>Paste it here before you send. The button in the email opens&nbsp;it.</>}
          </p>
        </div>
      )}
      <div>
        <label className="adm-label" htmlFor={id}>
          Add a line of your own (optional)
        </label>
        <textarea id={id} className="adm-field" rows={2} maxLength={400} value={line} disabled={sending} onChange={(e) => setLine(e.target.value)} />
      </div>
      <iframe
        ref={frame}
        className="adm-letter"
        title={`Email to ${p.name}`}
        // No scripts run in here. Same-origin only lets the page measure how tall the email is.
        sandbox="allow-same-origin"
        srcDoc={mail.html}
        style={{ height }}
        onLoad={fit}
      />
      <div className="adm-send">
        <button
          type="button"
          className="adm-primary"
          disabled={sending}
          onClick={async () => {
            if (call && !link) {
              setProblem('Add your booking link first. It starts with https://')
              document.getElementById(`${id}-url`)?.focus()
              return
            }
            if (again && link === p.callUrl) {
              setProblem(`${first} already has this link. Change it, then send.`)
              document.getElementById(`${id}-url`)?.focus()
              return
            }
            setSending(true)
            setProblem('')
            const why = await send(p, line.trim(), link)
            if (why) {
              setProblem(why)
              setSending(false)
            }
          }}
        >
          {sending ? 'Sending...' : `Send to ${first}`}
        </button>
        <span className="adm-sub">It goes to {p.email}</span>
      </div>
      {problem && (
        <p className="adm-bad" role="alert">
          {problem}
        </p>
      )}
    </div>
  )
}

const FIT: [Decision, string][] = [
  ['yes', 'Interested'],
  ['no', 'Not a fit'],
]

function CompanyRow({ c, decide }: { c: Company; decide: (c: Company, d: Decision) => Promise<void> }) {
  return (
    <li>
      <div className="adm-tool">
        <div>
          <div className="adm-tool-name">{c.tool}</div>
          <p className="adm-meta">
            {c.decision === 'new' ? <span>Sent in {day(c.submittedAt)}</span> : <span className="adm-wait">{c.decision === 'yes' ? 'You’re interested' : 'Not a fit'}</span>}
          </p>
        </div>
        <Buttons name={c.tool} choices={c.decision === 'new' ? FIT : []} onPick={(d) => decide(c, d)} />
      </div>
      <p className="adm-why">{c.does}</p>
      <dl className="adm-pairs" style={{ marginTop: 16 }}>
        <div>
          <dt>What they want to find out</dt>
          <dd>{c.questions.length ? c.questions.map((q, i) => `${i + 1}. ${q}`).join('\n') : c.ask}</dd>
        </div>
        {c.tries.length > 0 && (
          <div>
            <dt>What they want people to try</dt>
            <dd>{c.tries.map((t, i) => `${i + 1}. ${t}`).join('\n')}</dd>
          </div>
        )}
        {c.recording && (
          <div>
            <dt>Add on</dt>
            <dd>They want the recordings</dd>
          </div>
        )}
        <div>
          <dt>Who sent it</dt>
          <dd>
            {c.name}
            <br />
            <Mail email={c.email} />
            {c.phone && (
              <>
                <br />
                {c.phone}
              </>
            )}
            <br />
            <Address value={c.website} />
          </dd>
        </div>
      </dl>
    </li>
  )
}
