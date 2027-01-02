import { QUESTIONS } from '@/lib/front-row-options'

/** One made-up project, from the company's questions to all 50 answers. Sample Scheduler isn't a real tool. */
export const TOOL = 'Sample Scheduler'
export const DOES = 'It books interviews, so recruiters and candidates don’t have to email back and forth to find a time.'

/** The two questions the company wrote itself, why Stephanie would look twice, and how she'd word it. */
export const CHANGED = [
  { n: 4, theirs: 'How much time will this save you?', note: 'This one pushes for an answer. It assumes the tool saves time.', hers: 'Would it save a hiring team time, cost them time or neither?' },
  { n: 7, theirs: 'What does your company pay for scheduling today?', note: 'This asks for private information, and it only tells them about one company.', hers: 'What should a tool like this cost?' },
]
export const ASKED = QUESTIONS.map((q, i) => CHANGED.find((c) => c.n === i)?.hers ?? q)

/** What the company asked people to try. */
export const TRIES = ['Book an interview with three people', 'Move that interview to another day', 'Find out which candidates haven’t replied yet']

export const MEMBERS = [
  { id: 'maya', name: 'Maya Torres', title: 'Director of talent acquisition', field: 'Software', about: '12 years in hiring. Moved two companies to a new applicant tracking system.', knows: 'Calendly, Greenhouse, Ashby' },
  { id: 'dev', name: 'Dev Patel', title: 'Senior recruiting manager', field: 'Retail', about: '9 years in hiring. Runs hourly hiring for 40 stores.', knows: 'Lever, HireVue, Calendly' },
  { id: 'renee', name: 'Renee Brooks', title: 'Director of talent acquisition', field: 'Healthcare', about: '15 years in hiring. Hires nurses for a hospital system.', knows: 'Workday, SmartRecruiters' },
  { id: 'sam', name: 'Sam Whitfield', title: 'Senior recruiting manager', field: 'Biotech', about: '8 years in hiring. Hires scientists, mostly with panel interviews.', knows: 'GoodTime, Greenhouse' },
  { id: 'lena', name: 'Lena Ortiz', title: 'Director of recruiting', field: 'Banking', about: '14 years in hiring. Took six tools through a bank’s security review.', knows: 'Workday, iCIMS' },
  { id: 'chris', name: 'Chris Nguyen', title: 'Senior recruiting manager', field: 'Logistics', about: '10 years in hiring. Hires drivers and warehouse teams.', knows: 'Paradox, Indeed' },
  { id: 'tasha', name: 'Tasha Green', title: 'Director of talent acquisition', field: 'Education', about: '11 years in hiring. Hires teachers and school staff.', knows: 'Ashby, Gem' },
]

/** The five who said yes, in the same order as MEMBERS, with what they wrote. */
const ANSWERS: { answers: string[] }[] = [
  {
    answers: [
      'I thought it was a calendar. It took me a minute to see it was for interviews.',
      'Teams with one coordinator and a lot of phone screens. Software companies that are growing fast would feel it first.',
      'Connecting the sample calendar. I gave up after ten minutes and typed the times in myself.',
      'Candidates pick their own time. That part took me two minutes.',
      'It would save time on phone screens. Onsites would take the same.',
      'Calendly, and the spreadsheet most teams keep next to it.',
      'A team under ten people would buy it to stop emailing back and forth. A bigger team would wait until the hiring manager calendars work.',
      'About $100 a month for a small team.',
      'The head of talent and someone in IT, because it reads calendars.',
      'Try it on phone screens first and see if your hiring managers will connect.',
    ],
  },
  {
    answers: [
      'The first screen says interview scheduling, so I didn’t have to guess.',
      'Hourly hiring. Stores, restaurants and warehouses book a lot of interviews, and many candidates don’t show up.',
      'I looked for group interviews and never found them.',
      'The reminder texts. They sound like a person wrote them.',
      'It would save time for any team that still calls people to remind them.',
      'Phone calls and a shared calendar. A lot of hourly teams still do it by hand.',
      'They’d buy it for the reminder texts, because no-shows are expensive. They’d pass if it can’t do group interviews.',
      'By location would make sense, maybe $20 each. Hourly teams don’t think about seats.',
      'The VP over hiring, and whoever runs candidate texts.',
      'If you hire hourly, get it for the texts.',
    ],
  },
  {
    answers: [
      'I thought it was part of an applicant tracking system.',
      'Hospitals and schools, where three or four people have to be in the same interview.',
      'I moved an interview and couldn’t tell if the candidate had been emailed.',
      'It found a time for three busy people faster than I do.',
      'It would cost time for a team that has to copy everything back into another system.',
      'Most of a coordinator’s afternoon.',
      'They’d buy it if it sends the interview back to their applicant tracking system. Without that, most healthcare teams would say no.',
      'Around $300 a month for a mid-size team.',
      'Legal and IT in healthcare. In smaller companies, only the head of HR.',
      'Ask about your applicant tracking system before you sit through a demo.',
    ],
  },
  {
    answers: [
      'I got right away that it’s for booking interviews.',
      'Teams that hire engineers or scientists, because panels take the longest to book.',
      'Setting up a panel. I looked everywhere, and it was under settings.',
      'It shows the candidate’s time zone next to mine.',
      'Neither one, until panels are easier to set up.',
      'The scheduling add-on that comes with some applicant tracking systems.',
      'Teams with simple interviews would buy it today. Teams with panels would try it and go back to what they had.',
      'About the same as an add-on, so nobody has to ask for more budget.',
      'The head of talent can usually approve it alone at this price.',
      'It’s good for simple interviews. Wait if you do a lot of panels.',
    ],
  },
  {
    answers: [
      'It looked like one more scheduling tool. I didn’t see what was different about it.',
      'Companies under 200 people that don’t have scheduling in their applicant tracking system yet.',
      'Signing in. It wanted access to my whole calendar, and a big company would never approve that.',
      'It looks clean, and the text is easy to read.',
      'It would save a small team time. A big team would have two places to check.',
      'Nothing at a big company. At a small one, a lot of email.',
      'A small company would buy it because it’s quick to set up. A big one wouldn’t, because it already pays for this somewhere else.',
      'Under $100 a month, or free with something else.',
      'The security team at any bank or large company, and they’d ask about the calendar access.',
      'It’s for companies that don’t have this built in yet.',
    ],
  },
]
export const LEADERS = ANSWERS.map((a, i) => ({ ...MEMBERS[i], ...a }))

/** What they said on the spot while they used it, one for each pin on the made-up screen (answers/screen.tsx). Who: their place in LEADERS. */
export const COMMENTS = [
  { who: 4, on: 'Allow calendar access', said: 'It wants my whole calendar. Our security team would never okay that.' },
  { who: 1, on: 'Interview type', said: 'Where are group interviews? I looked in here twice.' },
  { who: 2, on: 'Change the time', said: 'I moved it, and I can’t tell if the candidate got an email.' },
  { who: 0, on: 'Connect a calendar', said: 'I tried this for ten minutes, then I typed the times in myself.' },
  { who: 3, on: 'Settings', said: 'Panels are in here? I looked everywhere else first.' },
]
