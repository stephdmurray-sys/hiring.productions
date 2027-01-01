'use client'

import { useRef, useState, type FocusEvent, type ReactNode } from 'react'

/**
 * Faces that roll across the screen (Stephanie, Jan 1, 2027). They stop while a mouse is over them, while the
 * keyboard is on one, and with the Pause button. With reduced motion on they hold still and the row scrolls by
 * hand instead (followBandCss). `children` is one full set, `again` a copy that fills the loop, and `end` the
 * button that sits beside Pause.
 */
export function FaceReel({ children, again, end }: { children: ReactNode; again: ReactNode; end: ReactNode }) {
  const [paused, setPaused] = useState(false)
  const row = useRef<HTMLDivElement>(null)

  // On the keyboard the row goes back to its start and the face you're on moves to the middle.
  function on(e: FocusEvent<HTMLElement>) {
    const r = row.current
    if (!r || !e.target.matches(':focus-visible')) return
    const face = e.target.getBoundingClientRect()
    r.scrollLeft += face.left + face.width / 2 - r.clientWidth / 2
  }

  // Put it back when the keyboard leaves.
  function left(e: FocusEvent) {
    if (row.current && !e.currentTarget.contains(e.relatedTarget as Node | null)) row.current.scrollLeft = 0
  }

  return (
    <>
      <div className={`fb-reel${paused ? ' is-paused' : ''}`} ref={row} onFocus={on} onBlur={left}>
        <div className="fb-track">
          {children}
          {again}
        </div>
      </div>
      <div className="wrap">
        <div className="fb-foot">
          {end}
          <button type="button" className="fb-pause" onClick={() => setPaused(!paused)}>
            <i className={paused ? 'is-play' : ''} aria-hidden="true" />
            {paused ? 'Play' : 'Pause'}
            <span className="sr-only"> the moving faces</span>
          </button>
        </div>
      </div>
    </>
  )
}
