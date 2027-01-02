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
            On your personal computer, press Open {TOOL}. It will ask you to add a comment button to your browser. Then sign in with the login we emailed&nbsp;you.
          </p>
        </div>
      </div>
      <div>
        <h3>
          Explore the tool <span>About 10 minutes</span>
        </h3>
        <div>
          <p>Look around and see how it works. Use the sample candidates, and don&rsquo;t connect your real calendar or&nbsp;email.</p>
        </div>
      </div>
      <div>
        <h3>
          Complete the tasks <span>About 25 minutes</span>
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
          <p>The company chose these questions. Think about all kinds of hiring teams, not only your&nbsp;own.</p>
        </div>
      </div>
    </div>
  )
}
