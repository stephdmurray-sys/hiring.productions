'use client'

import { useState } from 'react'
import { JOB_REPORT, JOB_SIGNS, JOB_VERDICTS, JOB_VERIFY_SRC, jobVerdict } from '@/lib/evidence/job-signs'
import { keepLast } from '@/lib/site-line'

/**
 * Tap the signs you see, get a straight answer (Dec 30, 2026, "Fix the first
 * five"). Before this the page listed six signs and left people to work out
 * the answer. Nothing picked is saved or sent. "None of these" is its own
 * choice, so nobody reads "looks fine" before they've looked.
 */
export function JobCheck() {
  const [seen, setSeen] = useState<string[]>([])
  const [none, setNone] = useState(false)

  const toggle = (id: string) => {
    setNone(false)
    setSeen((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }
  const answered = none || seen.length > 0
  const kind = jobVerdict(seen)
  const v = JOB_VERDICTS[kind]
  const reasons = JOB_SIGNS.filter((s) => seen.includes(s.id))

  return (
    <div className="jc">
      <fieldset className="jc-signs">
        <legend>Tap every sign you see</legend>
        {JOB_SIGNS.map((s) => (
          <label className="jc-row" key={s.id}>
            <input type="checkbox" checked={seen.includes(s.id)} onChange={() => toggle(s.id)} />
            <span>{keepLast(s.sign.replace('amazon-jobs', 'amazon\u2011jobs'))}</span>
          </label>
        ))}
        <label className="jc-row jc-none">
          <input
            type="checkbox"
            checked={none}
            onChange={() => {
              setNone((n) => !n)
              setSeen([])
            }}
          />
          <span>I don&rsquo;t see any&nbsp;of&nbsp;these</span>
        </label>
        {/* Phones: the answer sits under the list, so it follows along at the bottom while the list is on screen. */}
        {answered && (
          <a className={`jc-mini jc-${kind}`} href="#jc-answer">
            <b>{v.title}</b> <span>See&nbsp;why</span>
          </a>
        )}
      </fieldset>

      <div className={`jc-answer${answered ? ` jc-${kind}` : ''}`} id="jc-answer" role="status">
        {!answered ? (
          <>
            <h3>Your answer shows up&nbsp;here</h3>
            <p>{keepLast('Tap what you see and you’ll know whether to keep going, check first or walk away.')}</p>
            <noscript>
              <p>If you see even one sign, stop. Look for the job on the company&rsquo;s own website, and never send money or bank details to get a&nbsp;job.</p>
            </noscript>
          </>
        ) : (
          <>
            <h3>{keepLast(v.title)}</h3>
            <p>{keepLast(kind === 'walk' && seen.length === 1 ? 'That one sign is enough. You don’t owe them a reply.' : v.lead)}</p>
            {reasons.length > 0 && (
              <ul className="jc-why">
                {reasons.map((r) => (
                  <li key={r.id}>
                    {keepLast(r.why)}{' '}
                    <a href={r.src.url} rel="noopener" target="_blank">
                      {r.src.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p className="jc-k">What to do now</p>
            <ol className="jc-do">
              {v.steps.map((s) => (
                <li key={s}>{keepLast(s)}</li>
              ))}
            </ol>
            <p className="jc-go">
              {kind === 'walk' ? (
                <a className="btn" href={JOB_REPORT.url} rel="nofollow noopener" target="_blank">
                  Report it to the FTC <span className="arr">&#8599;</span>
                </a>
              ) : (
                <a className="btn" href="#check">
                  Free ways to check <span className="arr">&darr;</span>
                </a>
              )}
              {kind === 'check' && (
                <a className="tl" href={JOB_VERIFY_SRC} rel="noopener" target="_blank">
                  The FTC&rsquo;s advice on checking
                </a>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  )
}
