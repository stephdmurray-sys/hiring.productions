'use client'

import { useEffect, useRef, useState } from 'react'

/** An email at its full height, whatever the width of the screen. */
export function MailFrame({ title, html }: { title: string; html: string }) {
  const frame = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(900)
  useEffect(() => {
    const fit = () => {
      const email = frame.current?.contentDocument?.querySelector('table')
      if (email) setHeight(Math.ceil(email.getBoundingClientRect().height))
    }
    const el = frame.current
    fit()
    el?.addEventListener('load', fit)
    window.addEventListener('resize', fit)
    return () => {
      el?.removeEventListener('load', fit)
      window.removeEventListener('resize', fit)
    }
  }, [])
  return <iframe ref={frame} title={title} srcDoc={html} sandbox="allow-same-origin" style={{ width: '100%', height, border: 0, display: 'block' }} />
}
