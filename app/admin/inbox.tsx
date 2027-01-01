'use client'

import { useCallback, useEffect, useId, useState, type FormEvent } from 'react'
import { toCsv, type ListEntry, type NewsletterList } from '@/lib/newsletter-list'
import { TOOL_STATUSES, isOpen, type ToolStatus } from '@/lib/tool-status'
import { VENDOR_ASKS, VENDOR_CATEGORIES } from '@/lib/vendor-options'
import type { ToolToReview } from '@/lib/vendor-submissions'

/**
 * The two lists at the top of the dashboard (Stephanie, Dec 28, 2026: "we
 * need a section for tools to review as well. I need those in one spot and
 * the emails for newsletters."). Both hold other people's addresses, so they
 * load only from endpoints that check the dashboard sign-in.
 */

const ASKED: Record<string, string> = {
  [VENDOR_ASKS[0]]: 'Offered to answer your questions in writing',
  [VENDOR_ASKS[1]]: 'Offered you a live demo',
  [VENDOR_ASKS[2]]: 'Wants to be on your watch list',
}

export function day(iso: string): string {
  const d = new Date(iso)
  if (!iso || Number.isNaN(d.getTime())) return ''
  const sameYear = d.getFullYear() === new Date().getFullYear()
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(sameYear ? {} : { year: 'numeric' }) })
}

/** Vendors type their own address, so only a plain web address becomes a link. */
export function webLink(website: string): string | null {
  const w = website.trim()
  try {
    const url = new URL(/^https?:\/\//i.test(w) ? w : `https://${w}`)
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') && !url.username ? url.href : null
  } catch {
    return null
  }
}

/** Loads a private list. Sends a signed-out browser to the sign-in page. */
export async function load<T>(path: string): Promise<T | null> {
  const res = await fetch(path, { cache: 'no-store' })
  if (res.status === 401) {
    window.location.href = '/admin/sign-in'
    return null
  }
  if (!res.ok) throw new Error(String(res.status))
  return (await res.json()) as T
}

export function LoadError({ what, retry }: { what: string; retry: () => void }) {
  return (
    <div role="alert" style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      <p className="adm-bad">{what} didn&rsquo;t&nbsp;load.</p>
      <button type="button" className="adm-btn" onClick={retry}>
        Try again
      </button>
    </div>
  )
}

/* ---------------------------------------------------------------- tools */

export function ToolsToReview() {
  const [tools, setTools] = useState<ToolToReview[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [said, setSaid] = useState('')
  const [problem, setProblem] = useState('')

  const refresh = useCallback(async () => {
    setFailed(false)
    try {
      const json = await load<{ tools: ToolToReview[] }>('/api/admin/tools')
      if (json) setTools(json.tools)
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  async function change(tool: ToolToReview, next: { status?: ToolStatus; notes?: string }): Promise<boolean> {
    setSaid('')
    setProblem('')
    try {
      const res = await fetch('/api/admin/tools', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: tool.id, ...next }),
      })
      if (res.status === 401) window.location.href = '/admin/sign-in'
      if (!res.ok) throw new Error(String(res.status))
      setTools((list) => (list ?? []).map((t) => (t.id === tool.id ? { ...t, ...next } : t)))
      if (next.status && isOpen(next.status) !== isOpen(tool.status)) {
        setSaid(isOpen(next.status) ? `${tool.product} is back on the list to review.` : `${tool.product} moved to Already decided.`)
      }
      return true
    } catch {
      setProblem(`${tool.product} didn’t save. Try that again.`)
      return false
    }
  }

  const open = (tools ?? []).filter((t) => isOpen(t.status))
  const decided = (tools ?? []).filter((t) => !isOpen(t.status))

  return (
    <section id="tools" className="adm-box" aria-labelledby="tools-title">
      <div className="adm-head">
        <div>
          <h2 id="tools-title" className="adm-h2">
            Tools to review{tools ? ` (${open.length})` : ''}
          </h2>
          <p className="adm-sub">What companies sent in through your site. Changing a status only sorts this list. It doesn&rsquo;t change your&nbsp;site.</p>
        </div>
      </div>

      <p className="adm-status" role="status" style={said ? { marginBottom: 16 } : undefined}>
        {said}
      </p>
      {problem && (
        <p className="adm-bad" role="alert" style={{ marginBottom: 16 }}>
          {problem}
        </p>
      )}

      {failed && <LoadError what="Your tools" retry={refresh} />}
      {!tools && !failed && <p className="adm-note">Loading your tools...</p>}
      {tools && open.length === 0 && <p className="adm-empty">Nothing to review right now. New tools show up here when a company sends one&nbsp;in.</p>}
      {open.length > 0 && (
        <ul className="adm-list">
          {open.map((t) => (
            <ToolRow key={t.id} tool={t} change={change} />
          ))}
        </ul>
      )}

      {decided.length > 0 && (
        <details className="adm-fold">
          <summary>Already decided ({decided.length})</summary>
          <ul className="adm-list" style={{ marginTop: 8 }}>
            {decided.map((t) => (
              <ToolRow key={t.id} tool={t} change={change} />
            ))}
          </ul>
        </details>
      )}

      {tools && <AddTool added={refresh} />}
    </section>
  )
}

function ToolRow({ tool, change }: { tool: ToolToReview; change: (t: ToolToReview, next: { status?: ToolStatus; notes?: string }) => Promise<boolean> }) {
  const [show, setShow] = useState(false)
  const [notes, setNotes] = useState(tool.notes)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const id = useId()
  const href = webLink(tool.website)
  const sent = day(tool.submittedAt)

  async function saveNotes(e: FormEvent) {
    e.preventDefault()
    setSaving(true)
    setSaved(await change(tool, { notes: notes.trim() }))
    setSaving(false)
  }

  return (
    <li>
      <div className="adm-tool">
        <div>
          <div className="adm-tool-name">
            {href ? (
              <a className="adm-link" href={href} target="_blank" rel="noopener noreferrer nofollow">
                {tool.product}
              </a>
            ) : (
              tool.product
            )}
          </div>
          <p className="adm-meta">
            {[tool.category, sent && `Sent in ${sent}`, ASKED[tool.ask] ?? tool.ask].filter(Boolean).map((part) => (
              <span key={part}>{part}</span>
            ))}
          </p>
          {tool.notes && !show && <p className="adm-say">{tool.notes}</p>}
        </div>
        <div className="adm-controls">
          <select
            className="adm-select"
            aria-label={`Status of ${tool.product}`}
            value={tool.status}
            disabled={saving}
            onChange={async (e) => {
              setSaving(true)
              // Notes typed but not saved go along, because the row can move to the other list.
              await change(tool, { status: e.target.value as ToolStatus, ...(notes.trim() !== tool.notes ? { notes: notes.trim() } : {}) })
              setSaving(false)
            }}
          >
            {TOOL_STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <button type="button" className="adm-btn" aria-expanded={show} aria-controls={`${id}-more`} aria-label={`${show ? 'Hide' : 'Show'} details for ${tool.product}`} onClick={() => setShow(!show)}>
            {show ? 'Hide' : 'Details'}
          </button>
        </div>
      </div>
      {show && (
        <div className="adm-more" id={`${id}-more`}>
          <dl>
            <div>
              <dt>What they wrote</dt>
              <dd>{tool.note || 'They didn’t leave a note.'}</dd>
            </div>
            <div>
              <dt>Who sent it</dt>
              <dd>
                {tool.name || 'No name given'}
                {tool.email && (
                  <>
                    {', '}
                    <a className="adm-link" href={`mailto:${encodeURIComponent(tool.email)}`}>
                      {tool.email}
                    </a>
                  </>
                )}
                {tool.phone && `, ${tool.phone}`}
              </dd>
            </div>
            {!href && (
              <div>
                <dt>Website they gave</dt>
                <dd>{tool.website || 'None'}</dd>
              </div>
            )}
          </dl>
          <form onSubmit={saveNotes}>
            <label className="adm-label" htmlFor={`${id}-notes`}>
              Your notes
            </label>
            <textarea
              id={`${id}-notes`}
              className="adm-field"
              rows={3}
              maxLength={2000}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value)
                setSaved(false)
              }}
            />
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 12 }}>
              <button type="submit" className="adm-btn" disabled={saving || notes.trim() === tool.notes}>
                {saving ? 'Saving...' : 'Save notes'}
              </button>
              <span className="adm-status" role="status">
                {saved ? 'Saved' : ''}
              </span>
            </div>
          </form>
        </div>
      )}
    </li>
  )
}

function AddTool({ added }: { added: () => Promise<void> }) {
  const [state, setState] = useState<'idle' | 'saving' | 'done'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setState('saving')
    setError('')
    try {
      const res = await fetch('/api/admin/tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      })
      if (res.status === 401) window.location.href = '/admin/sign-in'
      if (!res.ok) throw new Error()
      form.reset()
      await added()
      setState('done')
    } catch {
      setError('That didn’t save. Try it again.')
      setState('idle')
    }
  }

  return (
    <details className="adm-fold">
      <summary>Add a tool yourself</summary>
      <form className="adm-more adm-form" style={{ marginTop: 8 }} onSubmit={submit} onChange={() => state === 'done' && setState('idle')}>
        <p className="adm-note wide" style={{ margin: 0 }}>
          This only adds it to your list. Nobody gets an&nbsp;email.
        </p>
        <label>
          <span className="adm-label">Tool name</span>
          <input className="adm-field" name="product" required maxLength={120} autoComplete="off" />
        </label>
        <label>
          <span className="adm-label">Website</span>
          <input className="adm-field" name="website" required maxLength={200} inputMode="url" autoCapitalize="none" autoComplete="off" />
        </label>
        <label>
          <span className="adm-label">Kind of tool</span>
          <select className="adm-field" name="category" defaultValue="">
            <option value="">Not sure yet</option>
            {VENDOR_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="adm-label">What they want</span>
          <select className="adm-field" name="ask" defaultValue="">
            <option value="">Nothing, I found it</option>
            {VENDOR_ASKS.map((a) => (
              <option key={a} value={a}>
                {ASKED[a]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="adm-label">Who sent it (optional)</span>
          <input className="adm-field" name="name" maxLength={120} autoComplete="off" />
        </label>
        <label>
          <span className="adm-label">Their email (optional)</span>
          <input className="adm-field" name="email" type="email" maxLength={200} autoComplete="off" />
        </label>
        <label>
          <span className="adm-label">Date they sent it (optional)</span>
          <input className="adm-field" name="date" type="date" />
        </label>
        <label>
          <span className="adm-label">Status</span>
          <select className="adm-field" name="status" defaultValue="new">
            {TOOL_STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="wide">
          <span className="adm-label">What they wrote (optional)</span>
          <textarea className="adm-field" name="note" rows={3} maxLength={2000} />
        </label>
        <label className="wide">
          <span className="adm-label">Your notes (optional)</span>
          <textarea className="adm-field" name="notes" rows={2} maxLength={2000} />
        </label>
        <div className="wide" style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <button type="submit" className="adm-primary" disabled={state === 'saving'}>
            {state === 'saving' ? 'Adding...' : 'Add it to my list'}
          </button>
          <span className="adm-status" role="status">
            {state === 'done' ? 'Added' : ''}
          </span>
          {error && (
            <span className="adm-bad" role="alert">
              {error}
            </span>
          )}
        </div>
      </form>
    </details>
  )
}

/* ----------------------------------------------------------- newsletter */

const FIRST = 10

export function NewsletterEmails() {
  const [list, setList] = useState<(NewsletterList & { checkedResend: boolean }) | null>(null)
  const [failed, setFailed] = useState(false)
  const [all, setAll] = useState(false)
  const [said, setSaid] = useState('')

  const refresh = useCallback(async () => {
    setFailed(false)
    try {
      const json = await load<NewsletterList & { checkedResend: boolean }>('/api/admin/newsletter')
      if (json) setList(json)
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const people = list?.newsletter ?? []

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(people.map((p) => p.email).join('\n'))
      setSaid(people.length === 1 ? 'Copied 1 email' : `Copied ${people.length} emails`)
    } catch {
      setSaid('Your browser blocked copying. Use Download list instead.')
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob(['\ufeff', toCsv(people)], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `newsletter-emails-${new Date().toLocaleDateString('en-CA')}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setSaid('Downloaded')
  }

  return (
    <section id="newsletter" className="adm-box" aria-labelledby="newsletter-title">
      <div className="adm-head">
        <div>
          <h2 id="newsletter-title" className="adm-h2">
            Newsletter emails{list ? ` (${people.length})` : ''}
          </h2>
          <p className="adm-sub">Everyone who asked for your monthly email and hasn&rsquo;t unsubscribed.</p>
        </div>
        {people.length > 0 && (
          <div>
            <div className="adm-actions">
              <button type="button" className="adm-btn" style={{ minHeight: 44 }} onClick={copyAll}>
                Copy all emails
              </button>
              <button type="button" className="adm-btn" style={{ minHeight: 44 }} onClick={download}>
                Download list
              </button>
            </div>
            <p className="adm-status" role="status" style={said ? { marginTop: 8 } : undefined}>
              {said}
            </p>
          </div>
        )}
      </div>

      {failed && <LoadError what="Your newsletter emails" retry={refresh} />}
      {!list && !failed && <p className="adm-note">Loading your newsletter emails...</p>}
      {list && people.length === 0 && <p className="adm-empty">Nobody has signed up yet. When someone does, their email shows up&nbsp;here.</p>}
      {people.length > 0 && <People rows={all ? people : people.slice(0, FIRST)} />}
      {people.length > FIRST && !all && (
        <button type="button" className="adm-btn" style={{ marginTop: 16, minHeight: 44 }} onClick={() => setAll(true)}>
          Show all {people.length}
        </button>
      )}

      {list && !list.checkedResend && people.length + list.updates.length > 0 && (
        <p className="adm-note" style={{ color: '#FFD9A0' }}>
          Resend, the service that sends your site&rsquo;s emails, didn&rsquo;t answer just now. Anyone who used the unsubscribe link is already left out, but check again before you send&nbsp;anything.
        </p>
      )}
      {list && (list.others > 0 || list.unsubscribed > 0) && (
        <p className="adm-note">
          {list.others > 0 &&
            `${list.others === 1 ? '1 other person left an email' : `${list.others} other people left their email`} for something else, like a checklist or a scorecard. They didn’t ask for the newsletter, so they’re not on this\u00a0list. `}
          {list.unsubscribed > 0 && `${list.unsubscribed === 1 ? '1 person' : `${list.unsubscribed} people`} unsubscribed and ${list.unsubscribed === 1 ? 'is' : 'are'} left\u00a0out.`}
        </p>
      )}
      {list && list.updates.length > 0 && (
        <details className="adm-fold">
          <summary>Asked about one page only ({list.updates.length})</summary>
          <div style={{ marginTop: 8 }}>
            <People rows={list.updates} />
          </div>
        </details>
      )}
    </section>
  )
}

function People({ rows }: { rows: ListEntry[] }) {
  return (
    <ul className="adm-list">
      {rows.map((p) => (
        <li key={p.email} className="adm-person">
          <b>{p.email}</b>
          <span>{p.from}</span>
          <span>{day(p.date)}</span>
        </li>
      ))}
    </ul>
  )
}
