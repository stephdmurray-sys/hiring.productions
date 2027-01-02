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
 * (app/api/front-row/terms). Before it turns false, every `open` question
 * needs Stephanie's answer written into the words, and a lawyer should have
 * read them.
 */
export interface Term {
  title: string
  body: string[]
  /** A decision only Stephanie can make. Shown on the page while this is a draft. */
  open?: string
}

export const TERMS: { version: string; draft: boolean; intro: string; items: Term[]; confirm: string[] } = {
  version: 'draft-3',
  draft: true,
  intro: 'These are the terms between you and Stephanie Murray, who runs The Front Row on hiring.productions.',
  items: [
    {
      title: 'You choose your tools',
      body: ['Before you say yes to a tool, you’ll see what it is, about how long it takes and what it pays. It’s usually about an hour in all, which covers using the tool and answering 10 questions about it. You can say no to any of them.', 'If a tool needs an account in your name, you’ll know that before you say yes too.'],
    },
    {
      title: 'You say what you really think',
      body: ['You use the tool yourself and answer the questions honestly. You’re paid the amount you said yes to whether you love the tool or hate it, and everyone who does the same work on a tool is paid the same.'],
      open: 'How soon after you finish you’re paid.',
    },
    {
      title: 'What you see stays private',
      body: [
        'Anything you learn about a company or its tool stays between you, Stephanie and that company, unless it’s already public or the law says you have to share it. That includes which company it is.',
        'Don’t put your employer’s private information, or anything about real candidates, into the tool or your answers.',
      ],
    },
    {
      title: 'You’re free to do this work',
      body: [
        'You don’t work for, advise or own part of a company that sells hiring tools. If you have an employer, they allow paid outside work.',
        'If any of that changes, tell Stephanie before you say yes to another tool.',
      ],
    },
    {
      title: 'Your name is yours to share',
      body: ['A company sees your level and the kind of hiring you do. It sees your name, or anything else from your application, only if you say that’s okay.'],
    },
    {
      title: 'Your answers',
      body: ['The company reads what you wrote in your own words, next to everyone else’s. Leave out your name, your employer’s name and anything that points to either one.'],
      open: 'Who owns what you write, and how the company can use it.',
    },
    {
      title: 'You’re paid as a contractor',
      body: ['You’re an independent contractor, not an employee, and you take care of your own taxes. Stephanie sets up payment with you directly, and this site never asks for your tax, bank or ID details.'],
    },
    {
      title: 'Joining doesn’t promise you work',
      body: ['How many tools you see depends on which companies come in, so there’s no set amount of work. You or Stephanie can end this at any time by email. You’re still paid for what you finished, and what you learned stays private.'],
    },
    {
      title: 'If these terms change',
      body: ['You’ll see the new version on your page, and you choose whether to agree to it before your next tool.'],
      open: 'Which state’s law covers these terms.',
    },
  ],
  confirm: ['I’ve read these terms and I agree to them.', 'My employer allows paid outside work, or I don’t have an employer.'],
}

/** The short version people see before they apply. Same promises, fewer words. */
export const TERMS_SHORT = [
  'You see the tool, the time and the pay before you say yes, and you can say no.',
  'You’re paid the same whether you love the tool or hate it.',
  'What you learn about a company or its tool stays private.',
  'You don’t work for, advise or own part of a company that sells hiring tools. If you have an employer, they’re okay with paid outside work.',
  'You work as an independent contractor and take care of your own taxes.',
  'Joining doesn’t promise you work, and you can leave at any time.',
]

/** Everything on the page that someone agrees to, as one string, for the record kept with each agreement. */
export const termsText = () =>
  [TERMS.version, TERMS.intro, ...TERMS.items.flatMap((t) => [t.title, ...t.body]), ...TERMS.confirm].join('\n')
