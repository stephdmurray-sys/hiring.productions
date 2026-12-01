'use client'

import { useState } from 'react'
import { Logo } from '@/app/(rebrand)/_components/logo'

/**
 * The guide's hero question: "What do you need?" Each row is a plain
 * sentence; picking one answers in place with the tool, its score, what a
 * year costs and one button. Without scripts every row is a link to the
 * tool's review, so nothing is lost.
 */

export interface NeedAnswer {
  id: string
  ask: string
  /** Where the row goes without scripts. */
  href: string
  verdict: string
  why: string
  tool?: { id: string; name: string; domain: string; score: number | null; scoreNote: string; cost: string; money: string }
  /** A non-tool answer: a link to the part of the page that shows it. */
  more?: { href: string; label: string }
}

export function NeedPicker({ answers }: { answers: NeedAnswer[] }) {
  const [picked, setPicked] = useState<string | null>(null)
  const a = answers.find((x) => x.id === picked) ?? null
  return (
    <aside className="need" aria-labelledby="need-h">
      <h2 id="need-h">What do you need help with?</h2>
      <ul className="need-rows">
        {answers.map((x) => (
          <li key={x.id}>
            <a
              href={x.href}
              className="need-row"
              aria-pressed={picked === x.id}
              aria-controls="need-answer"
              role="button"
              onClick={(e) => {
                e.preventDefault()
                setPicked(x.id)
              }}
            >
              <span>{x.ask}</span>
              <span className="arr" aria-hidden="true">
                &rarr;
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div id="need-answer" className="need-answer" aria-live="polite">
        {a && (
          <div className="need-out" key={a.id}>
            <p className="need-verdict">
              {a.tool && <Logo domain={a.tool.domain} name={a.tool.name} size={40} />}
              {a.verdict}
            </p>
            <p className="need-why">{a.why}</p>
            {a.tool && (
              <>
                <div className="need-score">
                  {a.tool.score !== null ? (
                    <>
                      <span className="need-track" aria-hidden="true">
                        <i style={{ width: `${(a.tool.score / 5) * 100}%` }} />
                      </span>
                      <b>{a.tool.score.toFixed(2)}</b>
                    </>
                  ) : null}
                  <span className="need-note">{a.tool.scoreNote}</span>
                </div>
                <p className="need-cost">{a.tool.cost}</p>
                <p className="need-go">
                  <a className="btn btn-indigo" href={`/go/${a.tool.id}`}>
                    Visit {a.tool.name} &#8599;
                  </a>
                  <a className="tl tl-strong" href={`/reviews/${a.tool.id}`}>
                    Read the review <span className="arr">&rarr;</span>
                  </a>
                </p>
                <span className="money">{a.tool.money}</span>
              </>
            )}
            {a.more && (
              <p className="need-go">
                <a className="btn btn-coral" href={a.more.href}>
                  {a.more.label} <span className="arr">&rarr;</span>
                </a>
              </p>
            )}
          </div>
        )}
      </div>
    </aside>
  )
}
