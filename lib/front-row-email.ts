/**
 * The yes and the no to someone who applied to The Front Row. They come from
 * Hiring.Productions (Stephanie, Jan 1, 2027: "I don't need to be the one
 * source of everything").
 * The dashboard draws its preview with this same function, so what she sees
 * before she presses Send is what goes out.
 */
import { emailHtml, MAILING_ADDRESS } from '@/lib/email-layout'
import { FRONT_ROW, firstName, initials } from '@/lib/front-row-options'

const SIGN_OFF: [string, string] = [FRONT_ROW, 'Hiring.Productions']
const OWNER = 'Stephanie Murray founded Hiring.Productions and also built RepVera. We never share your email with any vendor.'

/** Who these emails come from: Hiring.Productions, at the address replies already go to. Any other domain keeps its own address. */
export function frontRowSender(from: string): string {
  const address = /<([^<>]+)>/.exec(from)?.[1] ?? from.trim()
  return `Hiring.Productions <${/@hiring\.productions$/i.test(address) ? 'hello@hiring.productions' : address}>`
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const FONT = "'Figtree','Avenir Next','Helvetica Neue',Helvetica,Arial,sans-serif"

/** The purple pass as real text in a table, so it shows with images blocked. */
function passHtml(name: string, level: string): string {
  return `<table role="presentation" width="240" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:240px;margin:0 0 26px;border:3px solid #1A1A22;border-radius:20px;border-collapse:separate;background:#6C47FF;">
<tr><td align="center" style="padding:14px 16px 0;"><div style="width:44px;height:9px;line-height:9px;font-size:0;border-radius:9px;background:#0F0F12;">&nbsp;</div></td></tr>
<tr><td align="center" style="padding:14px 16px 0;font-family:${FONT};font-size:21px;line-height:1.1;font-weight:900;letter-spacing:-0.02em;color:#FFFFFF;">${FRONT_ROW}</td></tr>
<tr><td align="center" style="padding:16px 16px 20px;"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr><td align="center" valign="middle" width="124" height="124" style="width:124px;height:124px;border-radius:62px;background:#C4B5FF;font-family:${FONT};font-size:46px;line-height:1;font-weight:900;letter-spacing:-0.04em;color:#1A1A22;">${esc(initials(name))}</td></tr></table></td></tr>
<tr><td style="padding:14px 18px 16px;background:#FFFFFF;border-top:3px solid #1A1A22;border-radius:0 0 16px 16px;font-family:${FONT};font-size:19px;line-height:1.2;font-weight:900;color:#1A1A22;">${esc(name)}<br><span style="font-size:14px;line-height:1.5;font-weight:700;color:#4A4A5A;">${esc(level)}</span><br><span style="font-size:14px;line-height:1.4;font-weight:700;color:#5432E0;">Member</span></td></tr>
</table>`
}

export function decisionEmail(
  decision: 'yes' | 'no',
  person: { name: string; level: string; vendor: 'Yes' | 'No'; employer: string },
  line: string,
): { subject: string; text: string; html: string } {
  const first = firstName(person.name)
  // One paragraph, whatever she types, so it can't turn into a list or a heading.
  const own = line.trim().replace(/\s+/g, ' ')
  const yes = decision === 'yes'
  const subject = yes ? 'You’re in' : `Your application to ${FRONT_ROW}`
  const body = yes
    ? [
        `We read your application, and we’d love to have you in ${FRONT_ROW}.`,
        own,
        'When a company brings a tool that fits your background, we’ll email you what it is, how long it takes and what it pays. You can say no to any of them. If you say yes, the company sees your name, title and a few lines about your background with your notes.',
        'No company has brought one yet, so we can’t give you a date. You’ll hear from us when one fits your background.',
        person.employer === 'I work for myself'
          ? ''
          : 'One thing to do now: check that your employer is okay with paid outside work. We’ll ask you to confirm it in writing before your first tool.',
        'We’re really glad you applied.',
      ]
    : [
        'Thank you for applying. We read your application, and we’re not adding you to the group right now.',
        own,
        'We’re keeping the group small, with a certain mix of levels and tools, so not everyone who applies gets in.',
        person.vendor === 'Yes' ? 'We also can’t add people who work with a company that sells hiring tools. If that changes, please apply again.' : 'If your role changes or you pick up new tools, please apply again.',
      ]
  const text = [`Hi ${first},`, ...body.filter(Boolean)].join('\n\n')
  return {
    subject,
    text: `${text}\n\n${SIGN_OFF.join('\n')}\n\n${MAILING_ADDRESS}`,
    html: emailHtml({ subject, text, ...(yes ? { art: passHtml(person.name, person.level) } : {}) }, null, { signOff: SIGN_OFF, owner: OWNER }),
  }
}
