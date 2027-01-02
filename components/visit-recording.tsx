'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { browserSaysNo, clarityIsRunning, forgetClarity, hasTypedWords, isPrivatePage, readAnswer, saveAnswer, startClarity, type Answer } from '@/lib/visit-recording'

/**
 * Asks once whether we can record the visit, and starts Microsoft Clarity
 * only after a yes. Lives in the root layout. The rules are in
 * lib/visit-recording.ts.
 *
 * Both buttons look the same on purpose: a no has to be as easy as a yes.
 * While it's showing, the page gets that much extra room at the bottom, so
 * the card never hides the last button on a phone.
 */
export function VisitRecording() {
  const pathname = usePathname()
  const [ask, setAsk] = useState(false)
  const card = useRef<HTMLElement>(null)

  useEffect(() => {
    const keepOut = isPrivatePage(pathname ?? '') || hasTypedWords(window.location.search)
    if (keepOut) {
      setAsk(false)
      // Moved here from a recorded page without a full load: load again, so recording stops.
      if (clarityIsRunning()) window.location.reload()
      return
    }
    const answer = readAnswer()
    setAsk(answer === null)
    if (answer === 'yes') startClarity()
    else forgetClarity()
  }, [pathname])

  useEffect(() => {
    const el = card.current
    if (!ask || !el) return
    const root = document.documentElement
    const size = new ResizeObserver(() => root.style.setProperty('--ask-room', `${el.offsetHeight + 24}px`))
    size.observe(el)
    return () => {
      size.disconnect()
      root.style.removeProperty('--ask-room')
    }
  }, [ask])

  if (!ask) return null

  const reply = (answer: Answer) => {
    saveAnswer(answer)
    setAsk(false)
    if (answer === 'yes') startClarity()
  }

  return (
    <>
      <style>{CSS}</style>
      <section className="ask-rec" ref={card} aria-label="Recording your visit">
        <p className="ask-rec-q">Okay if we record your&nbsp;visit?</p>
        <p>
          Microsoft Clarity uses cookies to record clicks and scrolling, so we can fix what&rsquo;s confusing. What you type stays&nbsp;hidden.{' '}
          <a href="/privacy#recording">What we&nbsp;collect</a>
        </p>
        <div className="ask-rec-do">
          <button type="button" onClick={() => reply('yes')}>
            Sure
          </button>
          <button type="button" onClick={() => reply('no')}>
            No&nbsp;thanks
          </button>
        </div>
      </section>
    </>
  )
}

/** On the privacy page: says what this browser answered, and lets people change it. */
export function RecordingChoice() {
  const [answer, setAnswer] = useState<Answer | null | 'loading'>('loading')
  useEffect(() => setAnswer(readAnswer()), [])
  if (answer === 'loading') return null

  const on = answer === 'yes'
  if (browserSaysNo()) {
    return (
      <span className="rec-choice">
        <b>Recording is off. Your browser asks sites not to track you, and we listen to&nbsp;it.</b>
      </span>
    )
  }
  return (
    <span className="rec-choice">
      <b role="status">Recording is {on ? 'on' : 'off'} in this&nbsp;browser.</b>{' '}
      <button
        type="button"
        className="btn btn-quiet"
        onClick={() => {
          saveAnswer(on ? 'no' : 'yes')
          // A fresh load is the sure way to stop a recording, and it starts one the same way.
          window.location.reload()
        }}
      >
        {on ? 'Turn it off' : 'Turn it on'}
      </button>
    </span>
  )
}

const CSS = `
html{scroll-padding-bottom:var(--ask-room,0px);}
body{padding-bottom:var(--ask-room,0px);}
.ask-rec{position:fixed;z-index:60;left:24px;bottom:24px;width:min(430px,calc(100vw - 48px));box-sizing:border-box;padding:18px 20px 20px;background:#fff;color:#1A1A22;border:2px solid #1A1A22;border-radius:14px;box-shadow:5px 5px 0 #1A1A22;font-size:15px;line-height:1.5;text-align:left;}
.ask-rec p{margin:0;color:#4A4A5A;text-wrap:pretty;}
.ask-rec .ask-rec-q{font-size:18px;line-height:1.3;font-weight:900;color:#1A1A22;margin-bottom:4px;}
.ask-rec a{color:#5432E0;font-weight:700;text-decoration:underline;text-underline-offset:3px;border-radius:3px;}
.ask-rec a:hover{text-decoration-thickness:2px;}
.ask-rec-do{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px;}
.ask-rec button{min-height:46px;padding:10px 12px;border:2px solid #1A1A22;border-radius:8px;background:#fff;color:#1A1A22;font:inherit;font-weight:800;font-size:16px;line-height:1.1;cursor:pointer;}
.ask-rec button:hover{background:#EEEAFF;}
.ask-rec :focus-visible{outline:3px solid #6C47FF;outline-offset:2px;}
@media(max-width:600px){.ask-rec{left:12px;bottom:12px;width:calc(100vw - 28px);padding:14px 16px 16px;font-size:14.5px;box-shadow:3px 3px 0 #1A1A22;}.ask-rec .ask-rec-q{font-size:17px;}.ask-rec-do{margin-top:12px;}}
@media print{.ask-rec{display:none;}}
`
