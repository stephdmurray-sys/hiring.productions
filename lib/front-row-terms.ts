/**
 * The terms a talent leader agrees to on their own Front Row page before
 * they see a tool (Stephanie, Jan 1, 2027: "what are the terms to present
 * when signing up to be in the front row?").
 *
 * Plain text on purpose: the same words are on the page, in the hash kept
 * with each agreement, and in the file a lawyer reads.
 *
 * Changing the words: change `version` too. Everyone is then asked to agree
 * again on their page, and what they agreed to before stays on their record.
 * Git keeps the older words.
 *
 * DRAFT: nobody can agree to these on the live site while `draft` is true
 * (app/api/front-row/terms). Before it turns false, Stephanie says yes or no
 * to every `suggested` part, and a lawyer should have read them. Her answers
 * of Jan 1, 2027 are in: paid within 15 days, answers used inside the company
 * and never in its marketing, Washington law, and the company knows who the
 * leaders are.
 */
/** Who signs: the full legal name behind Hiring.Productions. Only Stephanie can say what it is, so don't guess it. Fill it in before `draft` turns false. */
export const LEGAL_NAME = '[full legal name goes here]'

export interface Term {
  title: string
  body: string[]
  /** A part she hasn't said yes to yet. Shown on the page while this is a draft. */
  suggested?: string
}

export const TERMS: { version: string; draft: boolean; intro: string; items: Term[]; confirm: string[] } = {
  version: 'draft-7',
  draft: true,
  intro: `These are the terms between you and Hiring.Productions (${LEGAL_NAME}), which runs The Front Row. “We” and “us” mean Hiring.Productions.`,
  items: [
    {
      title: 'You choose your tools',
      body: ['Before you agree to demo a tool, you’ll see what it is, which company makes it, how long it takes and what it pays. Most demos take about an hour, including 10 questions. You can decline any of them, and the company won’t know you were asked.', 'We’ll also tell you first if a tool needs an account in your name.'],
    },
    {
      title: 'You give honest feedback',
      body: ['You demo the tool yourself and answer the questions honestly. You’re paid the amount you agreed to, whether your feedback is positive or negative. Everyone who does the same work on a tool is paid the same. We pay you within 15 days of when you finish.'],
    },
    {
      title: 'What you see stays private',
      body: [
        'Anything you learn about a company or its tool stays between you, us and that company, unless it’s already public or the law says you have to share it. That includes which company it is.',
        'Don’t put your employer’s private information, or anything about real candidates, into the tool or your answers.',
      ],
    },
    {
      title: 'You’re free to do this work',
      body: [
        'You don’t work for, advise or own part of a company that sells hiring tools. If you have an employer, they allow paid outside work.',
        'If any of that changes, tell us before you agree to another demo.',
      ],
    },
    {
      title: 'The company knows who you are',
      body: [
        'When you agree to demo a tool, the company sees your name, photo, title and a few lines about your background, and your name is on your answers. You approve those lines before we share them.',
        'You’ll know which company it is before it knows who you are, so you can decline first. It doesn’t see the rest of your application.',
      ],
      suggested: 'exactly what the company sees, and that you can decline first.',
    },
    {
      title: 'Your answers',
      body: ['The company sees your answers in your own words, next to everyone else’s. You’re speaking for yourself and not for your employer.', 'The company can use your answers anywhere inside the company. It can’t use them, or your name, in its marketing.'],
    },
    {
      title: 'Comments on the screen',
      body: [
        'During a demo, you can click on a spot that confuses you and leave a comment. This needs a comment button in your browser, so use your own computer and not one from your employer.',
        'The company gets each comment with your name and a picture of the screen you were on. It can use them the same way as your answers. Nobody records your screen or your voice.',
        'We delete your comments from the comment tool within 30 days of when the company gets its answers.',
      ],
      suggested: 'the 30 days, and using your own computer.',
    },
    {
      title: 'You’re paid as a contractor',
      body: ['You’re an independent contractor, not an employee, and you take care of your own taxes. We set up payment with you directly, and this site never asks for your tax, bank or ID details.'],
    },
    {
      title: 'Joining doesn’t promise you work',
      body: ['How often you’re asked depends on which tools fit your background, so there’s no set amount of work. You or we can end this at any time by email. You’re still paid for what you finished, and what you learned stays private.'],
    },
    {
      title: 'If these terms change',
      body: ['You’ll see the new version on your page, and you choose whether to agree to it before your next tool.', 'Washington state law covers these terms.'],
    },
  ],
  confirm: ['I’ve read these terms and I agree to them.', 'My employer allows paid outside work, or I don’t have an employer.'],
}

/** Everything on the page that someone agrees to, as one string, for the record kept with each agreement. */
export const termsText = () =>
  [TERMS.version, TERMS.intro, ...TERMS.items.flatMap((t) => [t.title, ...t.body]), ...TERMS.confirm].join('\n')
