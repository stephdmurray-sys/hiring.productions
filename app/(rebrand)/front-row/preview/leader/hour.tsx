'use client'

import { useEffect, useRef, useState } from 'react'
import { TOOL, TRIES } from '../project'

/** What the hour looks like. The company's list stays hidden until they've looked around, so the first impression is real. */
export function Hour() {
  const [shown, setShown] = useState(false)
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    if (shown) list.current?.focus({ preventScroll: true })
  }, [shown])

  return (
    <div className="fr-rows ld-hour">
      <div>
        <h3>
          Get set up <span>About 5 minutes</span>
        </h3>
        <div>
          <p>
            Open the link in your email on your own computer. It will ask you to add a comment button to your browser. Then sign in to {TOOL} with the login in
            the same&nbsp;email.
          </p>
        </div>
      </div>
      <div>
        <h3>
          Explore the tool <span>About 10 minutes</span>
        </h3>
        <div>
          <p>Look around and see how it works. Use the sample candidates, and don&rsquo;t connect your real calendar or&nbsp;email.</p>
          <p className="ld-after">
            <b>If something confuses you, click on that spot and leave a&nbsp;comment.</b>
          </p>
        </div>
      </div>
      <div>
        <h3>
          Complete their tasks <span>About 25 minutes</span>
        </h3>
        <div>
          {shown ? (
            <>
              <p>If you run out of time, skip the last&nbsp;one.</p>
              <ol className="ld-try" ref={list} tabIndex={-1}>
                {TRIES.map((t) => (
                  <li key={t}>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <p>The company sent three tasks. Open them after you&rsquo;ve looked&nbsp;around.</p>
              <button type="button" className="btn fr-btn" onClick={() => setShown(true)}>
                Show the&nbsp;tasks
              </button>
            </>
          )}
        </div>
      </div>
      <div>
        <h3>
          Answer 10 questions <span>About 20 minutes</span>
        </h3>
        <div>
          <p>The company chose these&nbsp;questions.</p>
        </div>
      </div>
    </div>
  )
}
