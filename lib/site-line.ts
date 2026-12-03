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
