/**
 * The last two words of a heading or label, held on one line where they fit and wrapped only where they don't.
 * Stephanie's rule is no single word alone on a last line. Two words glued with a no-break space can be wider
 * than a small phone, and then they run off the screen. The .kl box (app/globals.css) can't grow wider than its
 * line, so on a phone too narrow for both words they wrap instead (Dec 27, 2026).
 */
export function KeepLast({ text }: { text: string }) {
  const m = text.trim().match(/^([\s\S]*?)(\S+ \S+)$/)
  if (!m) return <>{text}</>
  return (
    <>
      {m[1]}
      <span className="kl">{m[2].replace(/-/g, '\u2011')}</span>
    </>
  )
}
