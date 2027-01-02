'use client'

import { useCallback, useEffect, useState } from 'react'
import { CLARITY_HOME } from '@/lib/visit-recording'
import type { PageComment } from '@/lib/page-comments'
import { LoadError, day, load } from './inbox'

/** Where visitors get stuck: what they told us, and the way to the recordings. */
export function VisitorComments() {
  const [list, setList] = useState<PageComment[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [problem, setProblem] = useState('')

  const refresh = useCallback(async () => {
    setFailed(false)
    try {
      const json = await load<{ comments: PageComment[] }>('/api/admin/comments')
      if (json) setList(json.comments)
    } catch {
      setFailed(true)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  async function clear(c: PageComment) {
    setProblem('')
    const res = await fetch(`/api/admin/comments?id=${c.id}`, { method: 'DELETE' }).catch(() => null)
    if (res?.ok) setList((l) => (l ?? []).filter((x) => x.id !== c.id))
    else setProblem('That one didn’t clear. Try it again.')
  }

  return (
    <section id="stuck" className="adm-box" aria-labelledby="stuck-title">
      <div className="adm-head">
        <div>
          <h2 id="stuck-title" className="adm-h2">
            Where people get stuck{list ? ` (${list.length})` : ''}
          </h2>
          <p className="adm-sub">What visitors told you was confusing. Recordings and click maps are in Microsoft&nbsp;Clarity.</p>
        </div>
        <a className="adm-btn" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, textDecoration: 'none' }} href={CLARITY_HOME} target="_blank" rel="noopener noreferrer">
          Watch recordings
        </a>
      </div>
      {problem && (
        <p className="adm-bad" role="alert" style={{ marginBottom: 16 }}>
          {problem}
        </p>
      )}
      {failed && <LoadError what="Your comments" retry={refresh} />}
      {!list && !failed && <p className="adm-note">Loading your comments...</p>}
      {list && list.length === 0 && <p className="adm-empty">No comments yet. When somebody leaves one at the bottom of a page, it shows up&nbsp;here.</p>}
      {list && list.length > 0 && (
        <ul className="adm-list">
          {list.map((c) => (
            <li key={c.id}>
              <div className="adm-tool">
                <div>
                  <p className="adm-say" style={{ marginTop: 0, overflowWrap: 'anywhere', whiteSpace: 'pre-line' }}>
                    {c.text}
                  </p>
                  <p className="adm-meta">
                    <a className="adm-link" href={c.page} target="_blank" rel="noopener noreferrer">
                      {c.page === '/' ? 'Home page' : c.page}
                    </a>
                    <span>{day(c.at)}</span>
                  </p>
                </div>
                <div className="adm-controls">
                  <button type="button" className="adm-btn" aria-label={`Clear this comment from your list: ${c.text.slice(0, 60)}`} onClick={() => clear(c)}>
                    Clear
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
