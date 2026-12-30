/**
 * Good on Paper: Stephanie's newsletter, and the one newsletter on
 * hiring.productions (Dec 30, 2026, her yes to "have people sign up for that
 * on hiring.productions too").
 *
 * It's published on LinkedIn, and LinkedIn never shares subscriber emails. So
 * the site asks for the email first (a list she owns), then offers the
 * LinkedIn subscribe, where subscribers also follow her.
 *
 * Name, line and cadence as they read on her LinkedIn newsletter page,
 * Dec 30, 2026 ("Published biweekly").
 */
export const GOP_NAME = 'Good on Paper'
export const GOP_LINE = 'Careers, hiring, professional reputation, and what it’s really like to work with people.'
export const GOP_LINKEDIN_URL = 'https://www.linkedin.com/newsletters/good-on-paper-7515499774557552640/'
export const GOP_SOURCE = 'good_on_paper'

/** The welcome email for a Good on Paper sign-up. Plain text; the unsubscribe line is added when it's sent. */
export function goodOnPaperWelcome(): { subject: string; text: string } {
  return {
    subject: 'You’re on the list for Good on Paper',
    text: [
      'Thanks for signing up for Good on Paper.',
      '',
      'It’s my newsletter on careers, hiring, professional reputation, and what it’s really like to work with people. A new one comes out every other week, and you’ll get it here by email.',
      '',
      'If you’re on LinkedIn, you can subscribe there too and catch up on the past ones:',
      GOP_LINKEDIN_URL,
      '',
      'And if there’s something you want me to write about, just hit reply.',
      '',
      'Stephanie',
      'hiring.productions',
    ].join('\n'),
  }
}
