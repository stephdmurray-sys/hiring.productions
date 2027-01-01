'use client'

import { useEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent, type ReactNode } from 'react'

/**
 * The two careers pages, before and after. Hover over either one and it gets bigger while the other makes room
 * (Stephanie, Jan 1, 2027: "make it appear like an actual career page that when you hover over it get's bigger").
 * Keyboard focus does the same, and on a phone it's a tap. With reduced motion on, nothing grows on its own: the
 * button by each label does it, with no animation.
 */

type Which = 'before' | 'after'

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function BeforeAfterPages({ before, after }: { before: { label: ReactNode; page: ReactNode }; after: { label: ReactNode; page: ReactNode } }) {
  const [big, setBig] = useState<Which | null>(null)
  const touched = useRef(false)
  const box = useRef<HTMLDivElement>(null)

  // Stacked on a phone, the bigger page needs room above and below so it doesn't cover the other one.
  const open = (id: Which) => {
    const page = box.current?.querySelector<HTMLElement>(`.vr-side-${id} .vr-grow`)
    if (page) box.current?.style.setProperty('--room', `${Math.ceil(page.offsetHeight * 0.045)}px`)
    setBig(id)
  }

  // A tap anywhere else, or Escape, puts both pages back.
  useEffect(() => {
    if (!big) return
    const out = (e: globalThis.PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setBig(null)
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBig(null)
    }
    document.addEventListener('pointerdown', out)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', out)
      document.removeEventListener('keydown', esc)
    }
  }, [big])

  const side = (id: Which, label: ReactNode, page: ReactNode) => (
    <div
      className={`vr-side vr-side-${id}`}
      onPointerDown={(e: PointerEvent) => {
        touched.current = e.pointerType !== 'mouse'
      }}
      onPointerEnter={(e: PointerEvent) => {
        if (e.pointerType === 'mouse' && !calm()) open(id)
      }}
      onPointerLeave={(e: PointerEvent) => {
        if (e.pointerType === 'mouse' && !calm()) setBig(null)
      }}
      onFocus={(e: FocusEvent) => {
        if (!calm() && (e.target as HTMLElement).matches(':focus-visible')) open(id)
      }}
      onBlur={(e: FocusEvent) => {
        if (!calm() && !touched.current && !e.currentTarget.contains(e.relatedTarget as Node)) setBig(null)
      }}
      onClick={(e: MouseEvent) => {
        const t = e.target as HTMLElement
        if (t.closest('a')) return
        const button = Boolean(t.closest('button'))
        if (touched.current || e.detail === 0 || (calm() && button)) {
          if (big === id) setBig(null)
          else open(id)
        }
        touched.current = false
      }}
    >
      <div className="vr-grow">
        <div className="vr-top">
          <h3 className="vr-when">{label}</h3>
          <button type="button" className="vr-zoom" aria-pressed={big === id} aria-label={`Make this page bigger: ${id} VoiceaRoo`}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d={big === id ? 'M17 3l-5 5m0-4v4h4M3 17l5-5m-4 0h4v4' : 'M12 8l5-5m-4 0h4v4M8 12l-5 5m0-4v4h4'} />
            </svg>
          </button>
        </div>
        {page}
      </div>
    </div>
  )

  return (
    <div className="vr-two" data-big={big ?? undefined} ref={box}>
      {side('before', before.label, before.page)}
      {side('after', after.label, after.page)}
    </div>
  )
}
