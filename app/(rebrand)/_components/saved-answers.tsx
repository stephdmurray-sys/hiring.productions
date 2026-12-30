'use client'

import { useEffect, useState } from 'react'

/**
 * Answers a visitor types on /interview-practice, kept in their own browser
 * (Dec 30, 2026). Nothing is sent anywhere: a reload, a closed tab or a
 * changed skill brings the answers back, and one button clears them.
 */

const KEY = 'hp-interview-answers'
const CHANGED = 'hp-answers-changed'

type Answers = Record<string, string>

function readAll(): Answers {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? '{}')
    return v && typeof v === 'object' && !Array.isArray(v) ? (v as Answers) : {}
  } catch {
    return {}
  }
}

/** False when the browser won't keep anything (some private windows, or storage turned off). */
function writeAll(a: Answers): boolean {
  try {
    if (Object.keys(a).length === 0) window.localStorage.removeItem(KEY)
    else window.localStorage.setItem(KEY, JSON.stringify(a))
    return true
  } catch {
    return false
  }
}

export function SavedAnswer({ id, label, placeholder }: { id: string; label: string; placeholder: string }) {
  const [text, setText] = useState('')
  useEffect(() => {
    const load = () => setText(readAll()[id] ?? '')
    // Typed before the page finished loading: keep that, and save it.
    const typed = (document.getElementById(`a-${id}`) as HTMLTextAreaElement | null)?.value
    if (typed) {
      setText(typed)
      writeAll({ ...readAll(), [id]: typed })
    } else load()
    const onCleared = (e: Event) => {
      if ((e as CustomEvent).detail === 'cleared') setText('')
    }
    // The same page open in another tab.
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY || e.key === null) load()
    }
    window.addEventListener(CHANGED, onCleared)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(CHANGED, onCleared)
      window.removeEventListener('storage', onStorage)
    }
  }, [id])
  return (
    <label htmlFor={`a-${id}`}>
      {label}
      <textarea
        id={`a-${id}`}
        placeholder={placeholder}
        value={text}
        onChange={(e) => {
          const v = e.target.value
          setText(v)
          const all = readAll()
          if (v) all[id] = v
          else delete all[id]
          const kept = writeAll(all)
          window.dispatchEvent(new CustomEvent(CHANGED, { detail: kept ? 'saved' : 'blocked' }))
        }}
      />
    </label>
  )
}

/** Says where the answers live, and clears them after a second tap. */
export function SavedAnswersNote() {
  const [state, setState] = useState<'empty' | 'saved' | 'blocked' | 'cleared'>('empty')
  const [asking, setAsking] = useState(false)
  useEffect(() => {
    const has = () => Object.keys(readAll()).length > 0
    if (has()) setState('saved')
    const on = (e: Event) => {
      const d = (e as CustomEvent).detail
      setAsking(false)
      setState(d === 'blocked' ? 'blocked' : d === 'cleared' ? 'cleared' : has() ? 'saved' : 'empty')
    }
    window.addEventListener(CHANGED, on)
    return () => window.removeEventListener(CHANGED, on)
  }, [])
  const clear = () => {
    writeAll({})
    window.dispatchEvent(new CustomEvent(CHANGED, { detail: 'cleared' }))
  }
  return (
    <div className="ans-note no-print">
      <p role="status">
        {state === 'blocked'
          ? 'Your browser won’t let this page save your answers. Print them before you close it.'
          : state === 'cleared'
            ? 'Your answers are cleared from this device.'
            : 'Your answers save on this device as you type. We never see them.'}
      </p>
      {state === 'saved' &&
        (asking ? (
          <span className="ans-ask">
            <button type="button" className="ans-btn ans-yes" onClick={clear} autoFocus>
              Yes, clear them all
            </button>
            <button type="button" className="ans-btn" onClick={() => setAsking(false)}>
              Keep them
            </button>
          </span>
        ) : (
          <button type="button" className="ans-btn" onClick={() => setAsking(true)}>
            Clear my answers
          </button>
        ))}
    </div>
  )
}

export const savedAnswersCss = `
  .ans-note{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;margin-top:18px;}
  .ans-note p{margin:0;font-size:17px;line-height:1.5;color:var(--ink-2);text-wrap:pretty;}
  .ans-ask{display:inline-flex;flex-wrap:wrap;gap:10px;}
  .ans-btn{font:inherit;font-weight:800;font-size:15px;line-height:1.2;min-height:44px;padding:10px 16px;border:2px solid var(--ink);border-radius:8px;background:var(--surface);color:var(--ink);cursor:pointer;}
  .ans-btn:hover{background:var(--ink);color:#fff;}
  .ans-btn:focus-visible{outline:3px solid var(--indigo);outline-offset:3px;}
  .ans-yes{background:var(--coral);color:var(--coral-deep);}
`
