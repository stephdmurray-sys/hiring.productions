'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { browserSaysNo, clarityIsRunning, forgetClarity, hasTypedWords, isPrivatePage, readAnswer, saveAnswer, startClarity, type Answer } from '@/lib/visit-recording'

const ANSWERED = 'hp-recording-answered'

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
    window.dispatchEvent(new Event(ANSWERED))
  }

  return (
    <>
      <style>{CSS}</style>
      <section className="ask-rec" ref={card} aria-label="Recording your visit">
        <p className="ask-rec-q">Okay if we record your&nbsp;visit?</p>
        <p className="ask-rec-why">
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
  useEffect(() => {
    const read = () => setAnswer(readAnswer())
    read()
    // The question can be answered while this page is open.
    window.addEventListener(ANSWERED, read)
    return () => window.removeEventListener(ANSWERED, read)
  }, [])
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
.ask-rec{position:fixed;z-index:60;left:24px;right:24px;bottom:20px;max-width:1136px;margin:0 auto;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 28px;padding:12px 16px 12px 22px;background:#fff;color:#1A1A22;border:2px solid #1A1A22;border-radius:14px;box-shadow:4px 4px 0 #1A1A22;font-size:15px;line-height:1.45;text-align:left;}
.ask-rec p{margin:0;color:#4A4A5A;text-wrap:balance;}
.ask-rec .ask-rec-q{grid-column:1;font-size:17px;line-height:1.35;font-weight:900;color:#1A1A22;}
.ask-rec .ask-rec-why{grid-column:1;}
.ask-rec a{color:#5432E0;font-weight:700;text-decoration:underline;text-underline-offset:3px;border-radius:3px;}
.ask-rec a:hover{text-decoration-thickness:2px;}
.ask-rec-do{grid-column:2;grid-row:1 / span 2;display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.ask-rec button{min-height:46px;min-width:116px;padding:10px 12px;border:2px solid #1A1A22;border-radius:8px;background:#fff;color:#1A1A22;font:inherit;font-weight:800;font-size:16px;line-height:1.1;cursor:pointer;}
.ask-rec button:hover{background:#EEEAFF;}
.ask-rec :focus-visible{outline:3px solid #6C47FF;outline-offset:2px;}
@media(max-width:820px){.ask-rec{left:12px;right:16px;bottom:14px;grid-template-columns:minmax(0,1fr);padding:12px 14px 14px;font-size:14px;box-shadow:3px 3px 0 #1A1A22;}.ask-rec-do{grid-column:1;grid-row:auto;margin-top:10px;}.ask-rec button{min-width:0;min-height:44px;}}
@media print{.ask-rec{display:none;}}
`
