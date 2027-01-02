/**
 * The branded email (Stephanie, Dec 31, 2026: "the branding isn't on the
 * emails and that's not ok"). One layout for every email the site sends to a
 * visitor, matching the live site: white page, ink type, bold cards with a
 * thick ink border, black buttons, and the site's indigo bar with the
 * hiring.productions name in big type as real text (so it shows with images blocked; she turned down the icon and
 * horizontal logo as "smooshed" and approved the plain name).
 *
 * Emails are written as plain text first (lib/review-welcome.ts and friends),
 * and that text is still sent as the plain part. textToEmailHtml turns the
 * same words into the branded HTML part, so the two never say different
 * things:
 *
 *   blank line            new paragraph
 *   "- " / "1. "          a list
 *   "Label: https://..."  a named link; the first one standing alone is the button
 *   a line ending ":" or with no end mark, above more lines, is a small heading
 *   bare https://... in a sentence  a link named by its page
 *
 * The footer (who made it, why you got it, unsubscribe, the PO box) is drawn
 * by the layout, so the text's own footer and sign-off lines are left out here.
 */
import { OWNERSHIP_DISCLOSURE } from '@/lib/repvera'

export const MAILING_ADDRESS = 'hiring.productions, PO Box 3211, Silverdale, WA 98383'
const SITE = 'https://hiring.productions'

const C = {
  page: '#F5F5F8',
  paper: '#FFFFFF',
  ink: '#1A1A22',
  ink2: '#4A4A5A',
  ink3: '#62627A',
  indigo: '#5432E0',
  tint: '#EEEAFF',
  rule: '#E4E4EC',
  brand: '#6C47FF',
  dot: '#FFC2CD',
}
const FONT = "'Figtree','Avenir Next','Helvetica Neue',Helvetica,Arial,sans-serif"

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Joins the last two words with a no-break space, so no line ends on a word alone. */
const keepLast = (s: string) => s.replace(/ (\S+)$/, '\u00a0$1')

const URL_RE = /https?:\/\/[^\s<>()]+[^\s<>().,;:!?’”'"]/g

/** A name for a bare link, from its page: "hiring.productions/pricing-traps/zety" style, no query. */
function linkName(url: string): string {
  try {
    const u = new URL(url)
    if (/linkedin\.com$/.test(u.hostname) && u.pathname.startsWith('/newsletters/')) return 'Good on Paper on LinkedIn'
    if (u.hostname.endsWith('repvera.com') && u.pathname.startsWith('/u/')) return 'a real RepVera profile'
    const path = u.pathname.replace(/\/$/, '')
    return `${u.hostname.replace(/^www\./, '')}${path}`
  } catch {
    return url
  }
}

/** Escaped text where "14-day" or "sign-in" never breaks at its hyphen. */
const safe = (s: string) => esc(s).replace(/(\S+-\S+)/g, '<span style="white-space:nowrap;">$1</span>')

function inline(s: string): string {
  let out = ''
  let last = 0
  for (const m of s.matchAll(URL_RE)) {
    out += safe(s.slice(last, m.index))
    out += `<a href="${esc(m[0])}" style="color:${C.indigo};font-weight:700;text-decoration:underline;">${esc(linkName(m[0]))}</a>`
    last = (m.index ?? 0) + m[0].length
  }
  return out + safe(s.slice(last))
}

const P = `margin:0 0 18px;font-family:${FONT};font-size:17px;line-height:1.55;color:${C.ink};`
const H = `margin:26px 0 8px;font-family:${FONT};font-size:14px;line-height:1.4;font-weight:800;color:${C.indigo};`
const LI = `margin:0 0 8px;font-family:${FONT};font-size:17px;line-height:1.5;color:${C.ink};`

function button(label: string, url: string): string {
  return `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:6px 0 22px;"><tr><td style="border-radius:8px;background:${C.ink};">
<a href="${esc(url)}" style="display:inline-block;padding:15px 24px;font-family:${FONT};font-size:16px;font-weight:800;line-height:1.2;color:#FFFFFF;text-decoration:none;border-radius:8px;">${esc(label)} &rarr;</a>
</td></tr></table>`
}

/** "Label: url" on one line, or null. */
function labelled(line: string): { label: string; url: string } | null {
  const m = /^(.{1,90}?):\s+(https?:\/\/\S+)$/.exec(line.trim())
  return m ? { label: m[1].trim(), url: m[2] } : null
}

const isFooterLine = (l: string) =>
  l.startsWith(OWNERSHIP_DISCLOSURE.slice(0, 30)) || l.startsWith("You're getting this because") || l.startsWith('Unsubscribe in one click') || l === MAILING_ADDRESS
const isSignOff = (lines: string[]) =>
  (lines.length === 2 && /^Stephanie( Murray)?$/.test(lines[0]) && /hiring\.productions$/i.test(lines[1])) || (lines.length === 1 && /^Stephanie( Murray)?$/.test(lines[0]))

/** The line an inbox shows next to the subject: the email's first sentence, never the greeting or the subject again. */
function preheader(text: string, subject: string): string {
  const first = text.split(/\n+/).map((l) => l.trim()).find((l) => l && l !== subject && !/^Hi\b[^.!?]{0,80},$/.test(l) && !/^https?:/.test(l) && !l.startsWith(OWNERSHIP_DISCLOSURE.slice(0, 30)))
  return (first ?? '').replace(URL_RE, '').slice(0, 140)
}

export interface EmailParts {
  subject: string
  text: string
  /** The one thing to see first, drawn big in a tinted card under the heading (their line, their total). */
  feature?: string
  /** HTML drawn right under the heading (The Front Row's pass). Built by our own code, with every name in it escaped. */
  art?: string
}

/** The body of the email as HTML, from its plain text. */
function bodyHtml(text: string, feature?: string): string {
  const paras = text
    .split(/\n{2,}/)
    .map((p) => p.split('\n').map((l) => l.trimEnd()).filter(Boolean))
    .filter((p) => p.length)
  let buttonUsed = false
  const out: string[] = []
  const isFeature = (p?: string[]) => !!feature && !!p && p.length === 1 && p[0].trim() === feature.trim()
  for (const [n, lines] of paras.entries()) {
    if (lines.every(isFooterLine) || isSignOff(lines)) continue
    const kept = lines.filter((l) => !isFooterLine(l))
    if (!kept.length) continue
    if (isFeature(kept)) continue
    // "Here's your line, in writing:" leads into the feature, which is already drawn above.
    if (kept.length === 1 && /:$/.test(kept[0]) && isFeature(paras[n + 1])) continue

    let i = 0
    // A small heading: a first line ending in ":" or with no end mark, with more lines under it.
    const sentenceThenLink = kept.length === 2 && /^https?:\/\/\S+$/.test(kept[1])
    if (kept.length > 1 && !sentenceThenLink && !labelled(kept[0]) && !/^(- |\d+\. )/.test(kept[0]) && (/:$/.test(kept[0]) || (!/[.!?]$/.test(kept[0]) && !/:\s/.test(kept[0])))) {
      out.push(`<p style="${H}">${inline(keepLast(kept[0].replace(/:$/, '')))}</p>`)
      i = 1
    }
    const rest = kept.slice(i)
    // A sentence that ends in ":" with a bare link under it reads as one line with a named link.
    if (rest.length === 2 && /:$/.test(rest[0]) && /^https?:\/\/\S+$/.test(rest[1])) {
      out.push(`<p style="${P}">${inline(keepLast(rest[0].replace(/:$/, '.')))}</p>`)
      if (!buttonUsed) {
        out.push(button(linkName(rest[1]).startsWith('Good on Paper') ? 'Subscribe on LinkedIn' : `Open ${linkName(rest[1])}`, rest[1]))
        buttonUsed = true
      } else out.push(`<p style="${P}">${inline(rest[1])}</p>`)
      continue
    }
    if (rest.every((l) => l.startsWith('- '))) {
      out.push(
        `<ul style="margin:0 0 20px;padding:0 0 0 22px;">${rest
          .map((l) => {
            const t = l.slice(2)
            const lab = labelled(t)
            const lead = /^([^:]{2,45}): (.+)$/.exec(t)
            const body = lab
              ? `<a href="${esc(lab.url)}" style="color:${C.indigo};font-weight:700;text-decoration:underline;">${esc(lab.label)}</a>`
              : lead
                ? `<strong style="font-weight:800;">${esc(lead[1])}:</strong> ${inline(keepLast(lead[2]))}`
                : inline(keepLast(t))
            return `<li style="${LI}">${body}</li>`
          })
          .join('')}</ul>`,
      )
      continue
    }
    if (rest.every((l) => /^\d+\. /.test(l))) {
      out.push(`<ol style="margin:0 0 20px;padding:0 0 0 24px;">${rest.map((l) => `<li style="${LI}">${inline(keepLast(l.replace(/^\d+\.\s+/, '')))}</li>`).join('')}</ol>`)
      continue
    }
    for (const line of rest) {
      const lab = labelled(line)
      if (lab && rest.length === 1 && !buttonUsed) {
        out.push(button(lab.label, lab.url))
        buttonUsed = true
      } else if (lab) {
        out.push(`<p style="${P}"><a href="${esc(lab.url)}" style="color:${C.indigo};font-weight:700;text-decoration:underline;">${esc(lab.label)}</a></p>`)
      } else if (/^Total\b.*: .*\$/.test(line)) {
        // A total ("Total for 6 months: $73.35") is the number they came for.
        out.push(`<p style="${P}font-size:20px;font-weight:900;">${inline(keepLast(line))}</p>`)
      } else {
        out.push(`<p style="${P}">${inline(keepLast(line))}</p>`)
      }
    }
  }
  return out.join('\n')
}

/**
 * The whole branded email. `unsubscribeUrl` is the one-click link; with none
 * (a sign-in link nobody subscribed to), the footer leaves it out.
 */
export function emailHtml({ subject, text, feature, art }: EmailParts, unsubscribeUrl: string | null, opts: { signOff?: boolean | [name: string, under: string]; footer?: boolean; owner?: string } = {}): string {
  const signOff = opts.signOff ?? true
  const [signName, signUnder] = Array.isArray(signOff) ? signOff : ['Stephanie', 'Founder, hiring.productions']
  const footer = opts.footer ?? true
  const small = `margin:0 0 8px;font-family:${FONT};font-size:13px;line-height:1.55;color:${C.ink3};`
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<style>
  :root{color-scheme:light;supported-color-schemes:light;}
  @media (max-width:620px){
    .hp-wrap{padding:20px 12px !important;}
    .hp-card{padding:26px 20px !important;border-radius:14px !important;}
    .hp-h1{font-size:28px !important;}
    .hp-brand{font-size:24px !important;}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${esc(preheader(text, subject))}${'&#8199;&#65279;&#847; '.repeat(60)}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${C.page};">
<tr><td align="center" class="hp-wrap" style="padding:36px 16px;">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;">
<tr><td style="background:${C.brand};border:3px solid ${C.ink};border-radius:18px;padding:22px 28px;">
<a href="${SITE}" class="hp-brand" style="font-family:${FONT};font-size:30px;line-height:1.1;font-weight:900;letter-spacing:-0.02em;color:#FFFFFF;text-decoration:none;">hiring<span style="color:${C.dot};">.</span>productions</a>
</td></tr>
<tr><td style="height:14px;line-height:14px;font-size:0;">&nbsp;</td></tr>
<tr><td class="hp-card" style="background:${C.paper};border:3px solid ${C.ink};border-radius:18px;padding:34px 32px 30px;">
<h1 class="hp-h1" style="margin:0 0 20px;font-family:${FONT};font-size:32px;line-height:1.15;font-weight:900;letter-spacing:-0.02em;color:${C.ink};">${safe(keepLast(subject))}</h1>
${feature ? `<div style="margin:0 0 24px;padding:20px 22px;background:${C.tint};border:2px solid ${C.ink};border-radius:14px;font-family:${FONT};font-size:21px;line-height:1.4;font-weight:800;color:${C.ink};">${esc(keepLast(feature))}</div>` : ''}
${art ?? ''}
${bodyHtml(text, feature)}
${signOff ? `<p style="margin:26px 0 0;padding-top:20px;border-top:1px solid ${C.rule};font-family:${FONT};font-size:17px;line-height:1.4;font-weight:800;color:${C.ink};">${esc(signName)}<br><span style="font-size:14px;font-weight:600;color:${C.ink2};">${esc(signUnder)}</span></p>` : ''}
</td></tr>
${
  footer
    ? `<tr><td style="padding:22px 6px 0;">
<p style="${small}">${esc(keepLast(opts.owner ?? OWNERSHIP_DISCLOSURE))}</p>
${unsubscribeUrl ? `<p style="${small}">You’re getting this because you asked for it on hiring.productions. <a href="${esc(unsubscribeUrl)}" style="color:${C.ink3};text-decoration:underline;">Unsubscribe</a></p>` : ''}
<p style="${small}">${esc(keepLast(MAILING_ADDRESS))}</p>
</td></tr>`
    : ''
}
</table>
</td></tr>
</table>
</body>
</html>`
}
