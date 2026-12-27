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

/* Figtree 900 advance widths at 40px (measured in the browser, Dec 27, 2026), for KeepLast below. */
const W40_CHARS = " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~‑–‘’“”"
const W40 = [9.2,13,19.9,25.3,21.8,33.5,26,11.5,16.4,16.4,19.8,25.6,11.4,16,11.4,18.9,26.2,17.2,23.9,22.7,25.8,23.5,23.7,22.9,24.4,23.7,13.8,13.9,25.6,25.6,25.6,20.9,39.8,30,24.6,29.2,28.4,23.4,22.6,29.1,29.9,12.2,23.5,28.7,22.1,34.7,30.9,31.9,25,31.9,26.5,24,24.6,28,30,40.3,29.6,27.4,25,14.5,18.9,14.5,24.4,17.2,12.1,21.8,24.2,22,24.2,22.6,16.6,24.6,23.2,11.6,12.4,23.4,10.8,35.6,23.1,23.3,24.4,24.2,16.7,19.6,17,23.1,23.6,35.3,23.7,24.9,18.6,16.1,10.2,16.1,30.4,13.3,22,10.2,10.2,19.7,19.7]

/**
 * The CSS class for a heading's last two words (see KeepLast). Where both words fit side by side they stay
 * together in a .kl span. size is the heading's font size on a phone and inset the room beside it there (page
 * padding, a number badge, a card's padding); from them, r-W lets the words wrap like any others on a screen
 * under W pixels wide, where they no longer fit (app/globals.css). ls is the heading's letter spacing in em
 * (section headings -0.025em, page titles -0.03em). The estimate matched the browser within a pixel; the pair may
 * reach 10px into the side padding.
 */
export function keepLastClass(pair: string, size = 40, inset = 36, ls = -0.025) {
  const em = [...pair].reduce((a, ch) => a + (W40[W40_CHARS.indexOf(ch)] ?? 26), 0) / 40 + ls * pair.length
  const need = em * size + 1 + inset - 10
  return need <= 320 ? 'kl' : `kl r-${Math.min(600, Math.ceil(need / 10) * 10)}`
}

