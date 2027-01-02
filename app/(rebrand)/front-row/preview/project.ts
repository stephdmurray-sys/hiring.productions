import { QUESTIONS } from '@/lib/front-row-options'

/** One made-up project, from the company's questions to all 50 answers. Sample Scheduler isn't a real tool. */
export const TOOL = 'Sample Scheduler'
export const DOES = 'It books interviews, so recruiters and candidates don’t have to email back and forth to find a time.'

/** The two questions the company wrote itself, why Stephanie would look twice, and how she'd word it. */
export const CHANGED = [
  { n: 4, theirs: 'How much time will this save you?', note: 'This one pushes for an answer. It assumes the tool saves time.', hers: 'Would this save you time, cost you time or neither?' },
  { n: 7, theirs: 'What does your company pay for scheduling today?', note: 'This asks for private information about their employer.', hers: 'What would you expect to pay?' },
]
export const ASKED = QUESTIONS.map((q, i) => CHANGED.find((c) => c.n === i)?.hers ?? q)

/** What the company asked people to try, and how long each recording ran. */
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

/** The five who said yes, in the same order as MEMBERS, with how long each recording ran and what they wrote. */
const ANSWERS: { minutes: number; answers: string[] }[] = [
  {
    minutes: 41,
    answers: [
      'I thought it was a calendar. It took me a minute to see it was for interviews.',
      'Phone screens. My coordinator sets up about 30 a week.',
      'Connecting a hiring manager’s calendar. I gave up after ten minutes and typed the times in myself.',
      'Candidates pick their own time. That part took me two minutes.',
      'It would save me time on phone screens. Onsites would take the same.',
      'Calendly, and the spreadsheet we keep next to it.',
      'Yes, for a team under ten people. For a bigger team, the hiring manager calendars have to work first.',
      'About $100 a month for my team.',
      'Our head of IT, because it reads calendars.',
      'Try it on phone screens first and see if your hiring managers will connect.',
    ],
  },
  {
    minutes: 38,
    answers: [
      'The first screen says interview scheduling, so I didn’t have to guess.',
      'Group interviews for store hiring, if it let me put six people in one slot.',
      'I looked for group interviews and never found them.',
      'The reminder texts. They sound like a person wrote them.',
      'It would save time. We call people to remind them now.',
      'Nothing yet. We do all of this by phone.',
      'Yes. People not showing up is my biggest problem, and the texts would help with that.',
      'I’d want to pay by store, maybe $20 each.',
      'My VP, and whoever runs our candidate texts.',
      'If you hire hourly, get it for the texts.',
    ],
  },
  {
    minutes: 44,
    answers: [
      'I thought it was part of an applicant tracking system.',
      'Nurse interviews with three people on the panel.',
      'I moved an interview and couldn’t tell if the candidate had been emailed.',
      'It found a time for three busy people faster than I do.',
      'It would cost me time, because I’d have to copy everything back into our system.',
      'Most of a coordinator’s afternoon. We don’t have a tool for it today.',
      'Maybe. It has to send the interview back to our applicant tracking system.',
      'It depends on how many people use it. Around $300 a month.',
      'Legal, IT and our head of nursing.',
      'Ask about your applicant tracking system before you sit through a demo.',
    ],
  },
  {
    minutes: 40,
    answers: [
      'I got right away that it’s for booking interviews.',
      'Panel interviews. Phone screens are already easy for us.',
      'Setting up a panel. I looked everywhere, and it was under settings.',
      'It shows the candidate’s time zone next to mine.',
      'Neither one, until panels are easier to set up.',
      'The scheduling add-on we use now.',
      'Maybe. I need panels to work the way phone screens do.',
      'About the same as an add-on, so I don’t have to ask for more budget.',
      'Only my boss.',
      'It’s good for simple interviews. Wait if you do a lot of panels.',
    ],
  },
  {
    minutes: 36,
    answers: [
      'It looked like one more scheduling tool. I didn’t see what was different about it.',
      'I don’t think I would, because we already have this.',
      'Signing in. It wanted access to my whole calendar, and I’d never get that approved.',
      'It looks clean, and it’s easy to read on my phone.',
      'It would cost me time. I’d have two places to check.',
      'Nothing. Our applicant tracking system already schedules interviews.',
      'No. I’d have to explain why we’re paying for the same thing twice.',
      'I’d expect it to come free with something else.',
      'Our security team, and they’d say no.',
      'It’s for companies that don’t have this built in yet.',
    ],
  },
]
export const LEADERS = ANSWERS.map((a, i) => ({ ...MEMBERS[i], ...a }))
