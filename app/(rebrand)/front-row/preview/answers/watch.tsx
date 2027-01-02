'use client'

import { useState } from 'react'

/** Opens one leader's recording. In the preview there's nothing to open, so it says so. */
export function Watch({ name, minutes }: { name: string; minutes: number }) {
  const [pressed, setPressed] = useState(false)
  return (
    <>
      <span className="an-gap" aria-hidden="true" />
      {pressed ? (
        <p className="an-said" role="status">
          The recording opens&nbsp;here.
        </p>
      ) : (
        <button type="button" className="an-watch" aria-label={`Watch ${name}, ${minutes} minutes`} onClick={() => setPressed(true)}>
          Watch, {minutes}&nbsp;min
        </button>
      )}
    </>
  )
}
