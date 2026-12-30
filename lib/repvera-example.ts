/**
 * A small piece of Stephanie Murray's real RepVera profile, read on the live
 * profile on Dec 30, 2026 (it started as her Nov 15 screenshot). Used beside
 * the RepVera button on this site, with no invented quotes or people: every
 * count and word here is on her profile. Two lines are hers instead: the
 * "Known for" line (Nov 16, 2026) and her title, Talent Advisor.
 */
export const REPVERA_EXAMPLE = {
  name: 'Stephanie Murray',
  headline: 'Talent Advisor',
  photo: '/people/stephanie-solid.webp',
  profileUrl: 'https://www.repvera.com/u/stephaniemurray',
  asOf: 'December 30, 2026',
  /** Stephanie's wording for the "Known for" line, word for word (Nov 16, 2026). */
  knownFor: 'balancing strategic thinking with execution',
  /** Receipts by relationship. The profile lists "Others" second; here it goes last. */
  who: [
    ['Peers', 15],
    ['Managers', 3],
    ['Direct reports', 3],
    ['Clients', 3],
    ['Vendors', 2],
    ['Mentors', 1],
    ['Candidates', 1],
    ['Others', 10],
  ] as [string, number][],
  /** "How people describe her", in the profile's order. */
  words: ['Innovative', 'Impactful', 'Genuine', 'Passionate', 'Helpful', 'Connector', 'Driven', 'Inspirational', 'Leader', 'Knowledgeable'],
  /** "Confirmed traits": three marks means different kinds of people, at different companies, said it. Two means it's still building. */
  traits: [
    { name: 'Conscientiousness', marks: 3, detail: '6 people · 2 relationship types · 4 orgs' },
    { name: 'Integrity', marks: 2, detail: '2 people · 1 relationship type · 2 orgs' },
    { name: 'Prosocial impact', marks: 3, detail: '5 people · 3 relationship types · 4 orgs' },
    { name: 'Coachability', marks: 2, detail: '2 people · 2 relationship types · 1 org' },
  ],
}

export const repveraReceipts = () => REPVERA_EXAMPLE.who.reduce((n, [, c]) => n + c, 0)

/**
 * RepVera's free plan, word for word from its pricing page (read Nov 29, 2026): "Basic. Free for all.
 * Free plan $0 / month ... Unlimited uploads. Up to 25 receipts displayed. Sharable RepVera Lite.
 * Yours forever, across roles & companies. Start for free. No card. No expiry. No catch."
 */
export const REPVERA_FREE = {
  line: 'Unlimited uploads, up to 25 receipts on your profile, no card and no expiry.',
  /** Her sample shows more receipts than the free plan does, so the free page says so. */
  sample: `The profile here shows ${repveraReceipts()}, which is more than the free plan does.`,
  src: { label: 'RepVera’s pricing page', url: 'https://www.repvera.com/pricing', date: 'read November 29, 2026' },
}
