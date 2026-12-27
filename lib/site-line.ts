/**
 * The one plain sentence that says what the site is. Used for search
 * results, link previews, the share image and the footer, so it changes
 * in one place. Replaced "Both sides of hiring. Finally in the open." on
 * Nov 14, 2026: a slogan doesn't tell a stranger what the site is.
 */
export const SITE_LINE = 'Hiring tools ranked for job seekers and hiring teams. Nobody pays to be featured.'

/**
 * Joins the last two words with a no-break space, so a block never ends on one word alone (Stephanie's rule).
 */
export const keepLast = (s: string) =>
  s.replace(/(\S+) (\S+)\s*$/, (_m: string, a: string, b: string) => `${a.replace(/-/g, '\u2011')}\u00a0${b.replace(/-/g, '\u2011')}`)

/**
 * keepLast for headings. In a short heading (under 60 characters) a long last pair is left free: at heading
 * size on a phone a joined pair like "professional reputation" is wider than the screen and gets cut off.
 * Headings balance their lines in CSS (text-wrap: balance), which keeps the last line from being one short word.
 */
export const keepLastHead = (s: string) =>
  s.trim().length < 60 && (s.match(/(\S+) (\S+)\s*$/)?.slice(1).join(' ').length ?? 0) > 15 ? s : keepLast(s)

/* Figtree 900 advance widths at 40px, the section heading size on phones (measured in the browser, Dec 27, 2026). */
const W40_CHARS = " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~‑–‘’“”"
const W40 = [9.2,13,19.9,25.3,21.8,33.5,26,11.5,16.4,16.4,19.8,25.6,11.4,16,11.4,18.9,26.2,17.2,23.9,22.7,25.8,23.5,23.7,22.9,24.4,23.7,13.8,13.9,25.6,25.6,25.6,20.9,39.8,30,24.6,29.2,28.4,23.4,22.6,29.1,29.9,12.2,23.5,28.7,22.1,34.7,30.9,31.9,25,31.9,26.5,24,24.6,28,30,40.3,29.6,27.4,25,14.5,18.9,14.5,24.4,17.2,12.1,21.8,24.2,22,24.2,22.6,16.6,24.6,23.2,11.6,12.4,23.4,10.8,35.6,23.1,23.3,24.4,24.2,16.7,19.6,17,23.1,23.6,35.3,23.7,24.9,18.6,16.1,10.2,16.1,30.4,13.3,22,10.2,10.2,19.7,19.7]
const width40 = (t: string) => [...t].reduce((a, ch) => a + (W40[W40_CHARS.indexOf(ch)] ?? 26), 0) - 0.8 * t.length

/**
 * A section heading split for KeepLastHead: the text before the last two words, the last two words, and the
 * phone width below which those two words no longer fit side by side (null when they always fit, or when the
 * pair is left free as keepLastHead does). Above that width the pair stays together, so the heading never ends
 * on one word; below it the pair may wrap, so it never runs past the edge of the screen (Dec 27, 2026).
 * The pair may reach up to 10px into the page's 18px right padding, so at least 8px of space always stays at the edge.
 * besideBadge: the heading sits next to a number badge (48px badge and 14px gap on phones) after 18px of left padding.
 */
export function headParts(s: string, besideBadge: boolean) {
  const t = s.trim()
  const m = t.match(/^([\s\S]*?)(\S+ \S+)$/)
  if (!m || (t.length < 60 && m[2].length > 15)) return { head: t, pair: '', releaseBelow: null as number | null }
  // The width estimate matched the browser within 1px, so 1% plus 1px is enough margin for rendering differences.
  const need = width40(m[2]) * 1.01 + 1 + (besideBadge ? 18 + 48 + 14 + 8 : 18 + 8)
  const releaseBelow = need <= 320 ? null : Math.min(560, Math.ceil(need / 10) * 10)
  return { head: m[1], pair: m[2], releaseBelow }
}
