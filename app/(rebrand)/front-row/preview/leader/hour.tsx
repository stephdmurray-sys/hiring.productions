'use client'

import { useEffect, useRef, useState } from 'react'
import { TOOL, TRIES } from '../project'

/** What the hour looks like. The company's list stays hidden until they've looked around, so the first impression is real. */
export function Hour({ recorded }: { recorded: boolean }) {
  const [shown, setShown] = useState(false)
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    if (shown) list.current?.focus({ preventScroll: true })
  }, [shown])

  return (
    <div className="fr-rows ld-hour">
      {recorded && (
        <div>
          <h3>Start the recording</h3>
          <div>
            <p>
              Open your Zoom link, leave your camera off and share only the window with {TOOL} in it. Then say what you&rsquo;re thinking as you go, even when
              you&rsquo;re&nbsp;confused.
            </p>
          </div>
        </div>
      )}
      <div>
        <h3>
          Look around <span>About 10 minutes</span>
        </h3>
        <div>
          <p>Click on whatever you&rsquo;d click on if you&rsquo;d just bought it. The company wants to know what it&rsquo;s like to see it for the first time. Use the made-up candidates in there, and don&rsquo;t connect your real calendar or&nbsp;email.</p>
        </div>
      </div>
      <div>
        <h3>
          Try what they asked for <span>About 30 minutes</span>
        </h3>
        <div>
          {shown ? (
            <>
              <p>These are in order, and the first one matters most to them. If you run out of time, skip the last&nbsp;one.</p>
              <ol className="ld-try" ref={list} tabIndex={-1}>
                {TRIES.map((t) => (
                  <li key={t}>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
              {recorded && <p className="ld-after">Stop the recording when you&rsquo;re done. Your answers aren&rsquo;t&nbsp;recorded.</p>}
            </>
          ) : (
            <>
              <p>They sent three things for you to try. Look around first, then open the&nbsp;list.</p>
              <button type="button" className="btn fr-btn" onClick={() => setShown(true)}>
                I&rsquo;ve looked around. Show&nbsp;me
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
          <p>They&rsquo;re right below, and a sentence or two for each one is&nbsp;plenty.</p>
        </div>
      </div>
    </div>
  )
}
