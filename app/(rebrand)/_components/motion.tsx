'use client'

import { useEffect } from 'react'

/**
 * Score bars fill when they scroll into view (or when a hidden tab is
 * opened), instead of finishing off-screen before anyone sees them.
 * Without JavaScript, or with reduced motion, bars simply show full.
 */
export function Motion() {
  // Phones: every data table becomes a stack of cards, each value labeled with its column (chromeCss, .tbl-stack).
  useEffect(() => {
    for (const table of Array.from(document.querySelectorAll<HTMLTableElement>('table'))) {
      // The header is the thead, or (older guides) a first row made only of th cells.
      const first = table.querySelector('tr')
      const headRow = table.querySelector('thead tr') ?? (first && Array.from(first.children).every((c) => c.tagName === 'TH') ? first : null)
      if (!headRow || table.classList.contains('tbl-keep')) continue
      headRow.classList.add('tbl-head')
      const heads = Array.from(headRow.children).map((th) => (th as HTMLElement).innerText.replace(/\s+/g, ' ').trim())
      for (const row of Array.from(table.querySelectorAll('tr'))) {
        if (row === headRow || row.closest('thead')) continue
        let col = 0
        for (const cell of Array.from(row.children) as HTMLElement[]) {
          const span = Number(cell.getAttribute('colspan') || 1)
          const label = heads[col] ?? ''
          if (span > 1) cell.classList.add('tbl-span')
          else if (label === '#') cell.classList.add('tbl-rank')
          else if (col <= 1 && /^(tool|program|system|plan|level|your search|if your search takes)$/i.test(label)) cell.classList.add('tbl-title')
          else cell.setAttribute('data-label', label)
          col += span
        }
      }
      table.classList.add('tbl-stack')
    }
  }, [])

  // The sticky "On this page" bar marks the section you're reading, so you always know where you are.
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.toc-bar a[href^="#"]'))
    if (!links.length) return
    const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter((el): el is HTMLElement => !!el)
    const mark = () => {
      const line = 140
      let current: HTMLElement | undefined
      for (const t of targets) if (t.getBoundingClientRect().top <= line) current = t
      for (const a of links) {
        if (current && a.hash === `#${current.id}`) a.setAttribute('aria-current', 'true')
        else a.removeAttribute('aria-current')
      }
    }
    mark()
    window.addEventListener('scroll', mark, { passive: true })
    return () => window.removeEventListener('scroll', mark)
  }, [])

  // The homepage clapperboards clap once as each comes into view (homeTopCss, .is-clapping).
  // Two arriving together clap one after the other.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const claps = Array.from(document.querySelectorAll<HTMLElement>('.clap'))
    if (!claps.length) return
    const timers: number[] = []
    const io = new IntersectionObserver(
      (entries) => {
        let n = 0
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.unobserve(e.target)
          const el = e.target as HTMLElement
          timers.push(
            window.setTimeout(() => {
              el.classList.add('is-clapping')
              timers.push(window.setTimeout(() => el.classList.remove('is-clapping'), 1250))
            }, 450 + n++ * 420),
          )
        }
      },
      { threshold: 0.6 },
    )
    for (const c of claps) io.observe(c)
    return () => {
      io.disconnect()
      for (const t of timers) window.clearTimeout(t)
    }
  }, [])

  // Her face beside Where are you stuck? pops in and the arrow draws itself once the heading is in view (homeTopCss).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const points = Array.from(document.querySelectorAll<HTMLElement>('.ha-point'))
    if (!points.length) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.unobserve(e.target)
          e.target.classList.remove('pt-wait')
          e.target.classList.add('is-pointing')
        }
      },
      { threshold: 0.6 },
    )
    for (const p of points) {
      p.classList.add('pt-wait')
      io.observe(p)
    }
    return () => io.disconnect()
  }, [])

  // The homepage scoreboard: scores count up from zero as their board scrolls in, alongside the bars
  // (scoreCardsCss). A board already on screen keeps its numbers as they are.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lists = Array.from(document.querySelectorAll<HTMLElement>('.sb-list'))
    if (!lists.length) return
    const frames: number[] = []
    const run = (list: HTMLElement) => {
      Array.from(list.querySelectorAll<HTMLElement>('.sb-num')).forEach((el, i) => {
        const to = Number(el.dataset.n)
        const start = performance.now() + i * 100
        const step = (now: number) => {
          const p = Math.min(1, Math.max(0, (now - start) / 1100))
          el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(2)
          if (p < 1) frames.push(requestAnimationFrame(step))
          else el.textContent = el.dataset.n ?? el.textContent
        }
        frames.push(requestAnimationFrame(step))
      })
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.unobserve(e.target)
          run(e.target as HTMLElement)
        }
      },
      { threshold: 0.2 },
    )
    const vh = window.innerHeight
    for (const list of lists) {
      if (list.getBoundingClientRect().top <= vh * 0.9) continue
      for (const n of Array.from(list.querySelectorAll<HTMLElement>('.sb-num'))) n.textContent = '0.00'
      io.observe(list)
    }
    return () => {
      io.disconnect()
      for (const f of frames) cancelAnimationFrame(f)
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.remove('rv-wait')
          io.unobserve(e.target)
        }
      },
      { threshold: 0.2 },
    )
    const vh = window.innerHeight
    for (const b of Array.from(document.querySelectorAll<HTMLElement>('.board, .rj-rows, .sc-grid'))) {
      const r = b.getBoundingClientRect()
      const hidden = b.offsetParent === null
      if (hidden || r.top > vh * 0.9 || r.bottom < 0) {
        b.classList.add('rv-wait')
        io.observe(b)
      }
    }

    // Sections and cards below the first screen ease in as they arrive, a few at a time, so the page
    // feels like it moves with you. Anything already on screen (or above it) is never hidden.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('rv-show')
          e.target.classList.remove('rv-hide')
          reveal.unobserve(e.target)
        }
      },
      // Measured from the screen, never as a share of the section: 12% of a section taller than eight
      // phone screens can't fit on one screen, so a long list would stay hidden for good.
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    )
    const items = Array.from(
      document.querySelectorAll<HTMLElement>(
        'section, .guide, .g-card, .rec-sit, .cast, .pick, .efile, .vid, .row, .side, .sl-tool, .sign',
      ),
    ).filter((el) => !el.closest('footer, nav, header, .site-nav') && !el.querySelector('section'))
    const seen = new Set<HTMLElement>()
    for (const el of items) {
      if (seen.has(el)) continue
      seen.add(el)
      const r = el.getBoundingClientRect()
      if (el.offsetParent === null || r.top <= vh) continue
      // stagger siblings of the same kind
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.className === el.className) : []
      const i = Math.max(0, sibs.indexOf(el))
      el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`
      el.classList.add('rv-hide')
      reveal.observe(el)
    }
    return () => {
      io.disconnect()
      reveal.disconnect()
    }
  }, [])
  return null
}
