'use client'

import { useEffect, useState } from 'react'
import { keepLast } from '@/lib/site-line'

/**
 * "Can you spot the trap?" Four true-or-false lines, each built from the
 * same dated data as the rankings. Answer one and the fact behind it opens
 * under it. Without scripts the facts show in full under each line.
 */

export interface QuizItem {
  id: string
  statement: string
  answer: boolean
  explain: string
}

export function TrapQuiz({ items, more }: { items: QuizItem[]; more: { href: string; label: string } }) {
  const [given, setGiven] = useState<Record<string, boolean>>({})
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const done = Object.keys(given).length
  const right = items.filter((q) => given[q.id] === q.answer).length
  const finished = done === items.length

  return (
    <div className={`quiz${ready ? ' quiz-live' : ''}`}>
      <p className="quiz-sticker" aria-hidden="true">
        Pop quiz
      </p>
      <div className="quiz-head">
        <b>True or false?</b>
        <span aria-live="polite">{finished ? `You got ${right} of ${items.length}` : `${done} of ${items.length} answered`}</span>
      </div>
      <ol className="quiz-rows">
        {items.map((q, i) => {
          const has = q.id in given
          const ok = has && given[q.id] === q.answer
          return (
            <li key={q.id} className={`quiz-row${has ? (ok ? ' is-right' : ' is-wrong') : ''}`}>
              <span className="quiz-n" aria-hidden="true">
                {i + 1}
              </span>
              <div className="quiz-body">
                <p className="quiz-q">{keepLast(q.statement)}</p>
                <div className="quiz-btns" role="group" aria-label={`Question ${i + 1}`}>
                  {[true, false].map((v) => (
                    <button
                      key={String(v)}
                      type="button"
                      className={`quiz-btn${has && given[q.id] === v ? ' chosen' : ''}`}
                      aria-pressed={has && given[q.id] === v}
                      disabled={has}
                      onClick={() => setGiven((g) => ({ ...g, [q.id]: v }))}
                    >
                      {v ? 'True' : 'False'}
                    </button>
                  ))}
                </div>
                <p className="quiz-a">
                  {has && <b className="quiz-verdict">{ok ? 'Right.' : 'Not quite.'} </b>}
                  <span className="quiz-tf">{q.answer ? 'True.' : 'False.'} </span>
                  {q.explain}
                </p>
              </div>
            </li>
          )
        })}
      </ol>
      <div className="quiz-foot">
        <p>
          {finished
            ? right === items.length
              ? 'All four. You would spot a billing trap before checkout.'
              : 'Now you know what to look for before you pay.'
            : 'Tap True or False. The fact behind each one opens under it.'}
        </p>
        <a className="tl tl-strong" href={more.href}>
          {more.label} <span className="arr">&rarr;</span>
        </a>
      </div>
    </div>
  )
}
