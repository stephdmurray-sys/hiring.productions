/**
 * The emails someone who applied to The Front Row gets: the invite to a
 * call, the yes, the no, and the sign-in link to their own page. They come
 * from Hiring.Productions (Stephanie, Jan 1, 2027: "I don't need to be the
 * one source of everything"). The dashboard draws its preview with
 * leaderEmail, so what she sees before she presses Send is what goes out.
 */
import { emailHtml, MAILING_ADDRESS } from '@/lib/email-layout'
import { FRONT_ROW, SIGN_IN_PATH, firstName, initials } from '@/lib/front-row-options'

const SIGN_OFF: [string, string] = [FRONT_ROW, 'Hiring.Productions']
const OWNER = 'Stephanie Murray founded Hiring.Productions and also built RepVera. We never share your email with any vendor.'

/** Who these emails come from: Hiring.Productions, whatever name the setting has. The address stays the one that's set up to send. */
export const frontRowSender = (from: string) => `Hiring.Productions <${/<([^<>]+)>/.exec(from)?.[1] ?? from.trim()}>`

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const SITE = 'https://hiring.productions'
const FONT = "'Figtree','Avenir Next','Helvetica Neue',Helvetica,Arial,sans-serif"

/** The purple pass as real text in a table, so it shows with images blocked. */
function passHtml(name: string, level: string): string {
  return `<table role="presentation" width="240" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:240px;margin:0 0 26px;border:3px solid #1A1A22;border-radius:20px;border-collapse:separate;background:#6C47FF;">
<tr><td align="center" style="padding:14px 16px 0;"><div style="width:44px;height:9px;line-height:9px;font-size:0;border-radius:9px;background:#0F0F12;">&nbsp;</div></td></tr>
<tr><td align="center" style="padding:14px 16px 0;font-family:${FONT};font-size:21px;line-height:1.1;font-weight:900;letter-spacing:-0.02em;color:#FFFFFF;">${FRONT_ROW}</td></tr>
<tr><td align="center" style="padding:16px 16px 20px;"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td align="center" valign="middle" width="124" height="124" style="width:124px;height:124px;border-radius:62px;background:#C4B5FF;font-family:${FONT};font-size:46px;line-height:1;font-weight:900;letter-spacing:-0.04em;color:#1A1A22;">${esc(initials(name))}</td></tr></table></td></tr>
<tr><td style="padding:14px 18px 16px;background:#FFFFFF;border-top:3px solid #1A1A22;border-radius:0 0 16px 16px;font-family:${FONT};font-size:19px;line-height:1.2;font-weight:900;color:#1A1A22;">${esc(name)}<br><span style="font-size:14px;line-height:1.5;font-weight:700;color:#4A4A5A;">${esc(level)}</span><br><span style="font-size:14px;line-height:1.4;font-weight:700;color:#5432E0;">You’re in</span></td></tr>
</table>`
}

/** Stands in for her booking link in the dashboard preview until she adds one. Never sent: the API refuses a call invite without a link. */
const NO_LINK = 'https://example.com/your-booking-link'

/** The three emails she sends from the dashboard: an invite to a call, a yes and a no. */
export function leaderEmail(
  decision: 'call' | 'yes' | 'no',
  person: { name: string; level: string; vendor: 'Yes' | 'No'; employer: string },
  line: string,
  callUrl = '',
): { subject: string; text: string; html: string } {
  const first = firstName(person.name)
  // One paragraph, whatever she types, so it can't turn into a list or a heading.
  const own = line.trim().replace(/\s+/g, ' ')
  const yes = decision === 'yes'
  const subject = { call: 'Do you have 15 minutes to talk?', yes: 'You’re accepted', no: `Your application to ${FRONT_ROW}` }[decision]
  const body = {
    call: [
      `Thank you for applying to ${FRONT_ROW}. We’d like to talk with you before we decide.`,
      own,
      'It’s a 15 minute call about your experience with hiring tools and any questions you have.',
      `Pick a time: ${callUrl || NO_LINK}`,
      'If none of those times work, reply with a few that do.',
    ],
    yes: [
      `You’ve been accepted to ${FRONT_ROW}.`,
      own,
      'To join, sign in with the email you applied with, then read and agree to the terms.',
      `Sign in to your page: ${SITE}${SIGN_IN_PATH}`,
      'When a tool fits your background, we’ll email you the details and what it pays. You can accept or decline each one.',
      person.employer !== 'I work for myself' && 'The terms ask you to confirm that your employer allows paid outside work, so please check first.',
    ],
    no: [
      `Thank you for applying to ${FRONT_ROW}. We can’t offer you a spot right now.`,
      own,
      person.vendor === 'Yes' ? 'We also can’t accept people who work with a company that sells hiring tools. If that changes, you’re welcome to apply again.' : 'If your role changes or you get experience with new tools, you’re welcome to apply again.',
    ],
  }[decision]
  const text = [`Hi ${first},`, ...body.filter(Boolean)].join('\n\n')
  return {
    subject,
    text: `${text}\n\n${SIGN_OFF.join('\n')}\n\n${MAILING_ADDRESS}`,
    html: emailHtml({ subject, text, ...(yes ? { art: passHtml(person.name, person.level) } : {}) }, null, { signOff: SIGN_OFF, owner: OWNER }),
  }
}

/** The one-time link that opens someone's own page. */
export function signInEmail(link: string): { subject: string; text: string; html: string } {
  const subject = `Your sign-in link for ${FRONT_ROW}`
  const text = [
    'Tap the button to open your page. It works once and stops working in 15 minutes.',
    `Open my page: ${link}`,
    'If you didn’t ask for this, ignore it.',
  ].join('\n\n')
  return { subject, text, html: emailHtml({ subject, text }, null, { signOff: false, owner: OWNER }) }
}
