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
            Open the link in your email on your own computer. It asks you to add a comment button to your browser, then it opens {TOOL}. Type your name once, and
            you don&rsquo;t need a&nbsp;password.
          </p>
        </div>
      </div>
      <div>
        <h3>
          Look around <span>About 10 minutes</span>
        </h3>
        <div>
          <p>Click on whatever you&rsquo;d click on if you&rsquo;d just bought it. The company wants to know what it&rsquo;s like to see it for the first time. Use the made-up candidates in there, and don&rsquo;t connect your real calendar or&nbsp;email.</p>
          <p className="ld-after">
            <b>When something confuses you, click on that spot and say why.</b> Do that the whole time you&rsquo;re using it. A few words is&nbsp;plenty.
          </p>
        </div>
      </div>
      <div>
        <h3>
          Try what they asked for <span>About 25 minutes</span>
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
