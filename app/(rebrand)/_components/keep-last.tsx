import { keepLastClass } from '@/lib/site-line'

/**
 * The last two words of a heading or label, held on one line where they fit and wrapped only where they don't.
 * Stephanie's rule is no single word alone on a last line. Two words glued with a no-break space can be wider
 * than a small phone, and then they run off the screen (Dec 27, 2026).
 *
 * size and inset say where the heading sits on a phone: its font size there, and the room beside it (18px page
 * padding each side by default, more beside a number badge or inside a card). On a phone too narrow for both
 * words they wrap like any other words; the .kl box (app/globals.css) can't grow wider than its line either way.
 * ls is the heading's letter spacing in em, when it isn't the section heading's -0.025em.
 */
export function KeepLast({ text, size = 40, inset = 36, ls }: { text: string; size?: number; inset?: number; ls?: number }) {
  const m = text.trim().match(/^([\s\S]*?)(\S+ \S+)$/)
  if (!m) return <>{text}</>
  return (
    <>
      {m[1]}
      <span className={keepLastClass(m[2], size, inset, ls)}>{m[2].replace(/-/g, '\u2011')}</span>
    </>
  )
}
