'use client'

import { useEffect, useRef } from 'react'

/** Temporary, for checking phone widths and the printed sheets on the preview. Removed before this branch merges. */
export default function Check() {
  const ref = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const f = ref.current!
    f.style.width = `${Number(q.get('w')) || 390}px`
    f.onload = () => {
      const d = f.contentDocument!
      if (q.get('print')) for (const s of Array.from(d.querySelectorAll('style'))) if (s.textContent?.includes('@media print')) s.textContent = s.textContent.replace(/@media print/g, '@media all')
      const fit = () => {
        d.querySelectorAll('.rv-hide').forEach((e) => e.classList.remove('rv-hide'))
        f.style.height = `${d.documentElement.scrollHeight}px`
        // Anything wider than the screen, and any block whose last line holds one word.
        const wide = Array.from(d.body.querySelectorAll<HTMLElement>('*')).filter((e) => e.getBoundingClientRect().right > d.documentElement.clientWidth + 1 && !e.closest('.memphis')).map((e) => `${e.tagName}.${e.className}`)
        const lone: string[] = []
        for (const e of Array.from(d.querySelectorAll<HTMLElement>('.ba h1,.ba h2,.ba h3,.ba h4,.ba p,.ba li,.ba label,.ba legend,.ba dd,.ba button,.ba a,.ns p,.ns a,.rvn p,.rvn h2'))) {
          if (!e.innerText?.trim().includes(' ') || e.querySelector('input,textarea,p,li')) continue
          const w = d.createTreeWalker(e, NodeFilter.SHOW_TEXT)
          const words: { t: string; top: number; block: number }[] = []
          while (w.nextNode()) {
            const n = w.currentNode as Text
            for (const m of n.data.matchAll(/[^\s\u00a0]+/g)) {
              const r = d.createRange()
              r.setStart(n, m.index!)
              r.setEnd(n, m.index! + m[0].length)
              const b = r.getBoundingClientRect()
              if (b.width > 1) words.push({ t: m[0], top: Math.round(b.bottom), block: 0 })
            }
          }
          if (words.length < 3) continue
          const last = words[words.length - 1].top
          if (words[0].top < last - 6 && words.filter((x) => Math.abs(x.top - last) < 6).length === 1) lone.push(e.innerText.slice(-50))
        }
        document.getElementById('out')!.textContent = `width ${d.documentElement.clientWidth} | too wide: ${wide.slice(0, 5).join(', ') || 'none'} | one word alone: ${lone.join(' / ') || 'none'}`
      }
      setTimeout(fit, 1200)
      setTimeout(fit, 2500)
    }
    f.src = '/buried-in-applicants'
  }, [])
  return (
    <div style={{ background: '#ddd' }}>
      <p id="out" style={{ padding: 8, fontSize: 12 }} />
      <iframe ref={ref} title="check" style={{ border: 0, display: 'block', height: 900 }} />
    </div>
  )
}
