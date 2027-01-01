'use client'

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { decisionEmail } from '@/lib/front-row-email'
import { FRONT_ROW, firstName, type Company, type Decision, type Leader } from '@/lib/front-row-options'
import { LoadError, day, load, webLink } from './inbox'

/**
 * The Front Row on the dashboard: who applied and which companies sent a
 * tool (Stephanie, Dec 31, 2026: "I'll review their background and determine
 * adding"). Accept and Decline only sort the list. The email goes out when
 * she presses Send, and it's the one she's looking at.
 */

type Change = (body: Record<string, unknown>, method?: 'PATCH' | 'POST') => Promise<Record<string, unknown>>

class Refused extends Error {}

export function FrontRow() {
  const [leaders, setLeaders] = useState<Leader[] | null>(null)
  const [companies, setCompanies] = useState<Company[]>([])
  const [failed, setFailed] = useState(false)
  const [said, setSaid] = useState('')
  const [problem, setProblem] = useState('')

  const refresh = useCallback(async () => {
    setFailed(false)
    try {
      const json = await load<{ leaders: Leader[]; companies: Company[] }>('/api/admin/front-row')
      if (json) {
        setLeaders(json.leaders)
        setCompanies(json.companies)
      }
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const change: Change = async (body, method = 'PATCH') => {
    const res = await fetch('/api/admin/front-row', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (res.status === 401) window.location.href = '/admin/sign-in'
    const json = (await res.json().catch(() => ({}))) as Record<string, unknown>
    if (!res.ok) throw new Refused(String(json.error ?? res.status))
    return json
  }

  async function decide(kind: 'leader' | 'company', item: Leader | Company, decision: Decision) {
    const name = 'tool' in item ? item.tool : item.name
    setSaid('')
    setProblem('')
    try {
      await change({ kind, id: item.id, decision })
      if (kind === 'leader') setLeaders((l) => (l ?? []).map((x) => (x.id === item.id ? { ...x, decision } : x)))
      else setCompanies((l) => l.map((x) => (x.id === item.id ? { ...x, decision } : x)))
      if (decision === 'new') setSaid(`${name} is back on the list.`)
      else if (kind === 'leader') setSaid(`${name} is in the ${decision === 'yes' ? 'accepted' : 'declined'} list below. Nothing has been sent yet.`)
      else setSaid(`${name} moved to Already decided. They’re expecting an email from you.`)
    } catch {
      setProblem(`${name} didn’t save. Try that again.`)
    }
  }

  async function send(leader: Leader, line: string): Promise<string> {
    setSaid('')
    setProblem('')
    try {
      const json = await change({ id: leader.id, decision: leader.decision, line }, 'POST')
      setLeaders((l) => (l ?? []).map((x) => (x.id === leader.id ? { ...x, line, sentAt: String(json.sentAt) } : x)))
      setSaid(`Your email went to ${leader.name}.`)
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
  const yes = people.filter((p) => p.decision === 'yes')
  const no = people.filter((p) => p.decision === 'no')
  const openCos = companies.filter((c) => c.decision === 'new')
  const doneCos = companies.filter((c) => c.decision !== 'new')
  const have = (level: string) => yes.filter((p) => p.level === level).length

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
            <p className="adm-sub">Accept or Decline sorts your list and shows you the email. It goes out only when you press Send on&nbsp;it.</p>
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
              <ul className="adm-list">
                {open.map((p) => (
                  <Person key={p.id} p={p} decide={decide} send={send} />
                ))}
              </ul>
            )}
            {yes.length > 0 && (
              <details className="adm-fold" open>
                <summary>You accepted ({yes.length})</summary>
                <ul className="adm-list">
                  {yes.map((p) => (
                    <Person key={p.id} p={p} decide={decide} send={send} />
                  ))}
                </ul>
              </details>
            )}
            {no.length > 0 && (
              <details className="adm-fold" open={no.some((p) => !p.sentAt) || undefined}>
                <summary>You declined ({no.length})</summary>
                <ul className="adm-list">
                  {no.map((p) => (
                    <Person key={p.id} p={p} decide={decide} send={send} />
                  ))}
                </ul>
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
                <CompanyRow key={c.id} c={c} decide={decide} />
              ))}
            </ul>
          )}
          {doneCos.length > 0 && (
            <details className="adm-fold" open>
              <summary>Already decided ({doneCos.length})</summary>
              <p className="adm-sub" style={{ marginBottom: 12 }}>
                The form told each of them you&rsquo;d email to say if it&rsquo;s a fit and what it&nbsp;costs.
              </p>
              <ul className="adm-list">
                {doneCos.map((c) => (
                  <CompanyRow key={c.id} c={c} decide={decide} />
                ))}
              </ul>
            </details>
          )}
        </section>
      )}
    </div>
  )
}

type Decide = (kind: 'leader' | 'company', item: Leader | Company, decision: Decision) => Promise<void>

/** Accept and Decline, or Undo once it's decided. */
function Buttons({ name, yes, no, decision, onPick }: { name: string; yes: string; no: string; decision: Decision; onPick: (d: Decision) => Promise<void> }) {
  const [busy, setBusy] = useState(false)
  const pick = async (d: Decision) => {
    setBusy(true)
    await onPick(d)
    setBusy(false)
  }
  if (decision !== 'new')
    return (
      <div className="adm-controls adm-two">
        <button type="button" className="adm-btn" disabled={busy} aria-label={`Undo for ${name}`} onClick={() => pick('new')}>
          Undo
        </button>
      </div>
    )
  return (
    <div className="adm-controls adm-two">
      <button type="button" className="adm-btn adm-yes" disabled={busy} aria-label={`${yes}: ${name}`} onClick={() => pick('yes')}>
        {yes}
      </button>
      <button type="button" className="adm-btn" disabled={busy} aria-label={`${no}: ${name}`} onClick={() => pick('no')}>
        {no}
      </button>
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

function Person({ p, decide, send }: { p: Leader; decide: Decide; send: (p: Leader, line: string) => Promise<string> }) {
  const flags = [
    p.employer === 'I need to check' && 'Still has to check with their employer',
    p.employer === 'No' && 'Their employer doesn’t allow paid outside work',
    p.vendor === 'Yes' && `Works with a company that sells hiring tools${p.vendorName ? `: ${p.vendorName}` : ''}`,
  ].filter((f): f is string => !!f)
  const state = p.sentAt ? `Email sent ${day(p.sentAt)}` : p.decision === 'new' ? `Applied ${day(p.submittedAt)}` : 'Email not sent yet'

  return (
    <li>
      <div className="adm-tool">
        <div>
          <div className="adm-tool-name">{p.name}</div>
          <p className="adm-meta">
            <span>{p.level}</span>
            <span className={p.decision !== 'new' && !p.sentAt ? 'adm-wait' : undefined}>{state}</span>
          </p>
          <p className="adm-meta">
            <span>{p.tools.join(', ')}</span>
          </p>
        </div>
        {!p.sentAt && <Buttons name={p.name} yes="Accept" no="Decline" decision={p.decision} onPick={(d) => decide('leader', p, d)} />}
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
          </dl>
        </div>
      </details>
      {p.decision !== 'new' && !p.sentAt && <Letter p={p} decision={p.decision} send={send} />}
    </li>
  )
}

/** The email, as it will arrive, with room for a line of hers and the only button that sends it. */
function Letter({ p, decision, send }: { p: Leader; decision: 'yes' | 'no'; send: (p: Leader, line: string) => Promise<string> }) {
  const [line, setLine] = useState(p.line)
  const [sending, setSending] = useState(false)
  const [problem, setProblem] = useState('')
  const [height, setHeight] = useState(720)
  const frame = useRef<HTMLIFrameElement>(null)
  const id = useId()
  const first = firstName(p.name)
  const mail = useMemo(() => decisionEmail(decision, p, line), [decision, p, line])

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
        <p className="adm-letter-h">Nothing has gone to {first}&nbsp;yet</p>
        <p className="adm-sub">This is the {decision === 'yes' ? 'yes' : 'no'} they&rsquo;ll&nbsp;get.</p>
      </div>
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
            setSending(true)
            setProblem('')
            const why = await send(p, line.trim())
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

function CompanyRow({ c, decide }: { c: Company; decide: Decide }) {
  return (
    <li>
      <div className="adm-tool">
        <div>
          <div className="adm-tool-name">{c.tool}</div>
          <p className="adm-meta">
            <span>{c.stage}</span>
            {c.decision === 'new' ? <span>Sent in {day(c.submittedAt)}</span> : <span className="adm-wait">{c.decision === 'yes' ? 'You’re interested' : 'Not a fit'}</span>}
          </p>
        </div>
        <Buttons name={c.tool} yes="Interested" no="Not a fit" decision={c.decision} onPick={(d) => decide('company', c, d)} />
      </div>
      <p className="adm-why">{c.does}</p>
      <dl className="adm-pairs" style={{ marginTop: 16 }}>
        <div>
          <dt>What they want to find out</dt>
          <dd>{c.ask}</dd>
        </div>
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
