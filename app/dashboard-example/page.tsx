'use client'

import { useEffect, useState } from 'react'
import AdminPage from '@/app/admin/page'

/** Preview branch only, never merged: the real dashboard with made-up data, so Stephanie can try it before it goes live. */
const LONG = 'Our checker opens the resume someone plans to send and shows the text in the order a hiring system would read it. It runs in the browser and there is nothing to sign up for.\n\nWould you take a look?'
const t = (n: number, product: string, category: string, ask: string, date: string, status: string, notes = '', note = LONG) => ({
  id: String(n).padStart(24, '0'), name: 'Example Person', email: `person${n}@example.com`, product, website: `https://example.com/tool-${n}`, category, ask, note, submittedAt: `${date}T18:00:00Z`, status, notes,
})
let tools = [
  t(1, 'Example Interview Coach', 'Job search or interview tool', 'Answer your questions in writing', '2026-12-21', 'new'),
  t(2, 'Example Voice Screener', 'Candidate assessment', 'Get on your watch list (new product)', '2026-12-16', 'checked', 'No price or privacy page on their site yet. Ask for both before anything else.'),
  t(3, 'Example Remote Job Scam Checker With a Long Name', 'Job search or interview tool', 'Get on your watch list (new product)', '2026-11-29', 'checked', 'Free and does what it says. Worth watching.'),
  t(4, 'Example Hiring Tracker', 'Applicant tracking system', 'Give you a live demo', '2026-11-28', 'new', '', ''),
  t(5, 'Example Resume Builder', 'Resume builder or ATS checker', 'Answer your questions in writing', '2026-11-24', 'no', 'Three different prices on one page.'),
]
const from = ['Newsletter sign-up box', 'Resume tools guide', 'What should I use page', 'Ticked the newsletter box']
const newsletter = Array.from({ length: 14 }, (_, i) => ({ email: i === 3 ? 'someone.with.a.very.long.address.for.checking@example-company-name.com' : `example.reader${i + 1}@example.com`, from: from[i % 4], date: `2026-12-${String(27 - i).padStart(2, '0')}T18:00:00Z` }))
const empty = typeof window !== 'undefined' && window.location.search.includes('empty')
const stats = { visitors: { today: 6, yesterday: 9, uniqueInWindow: 48, pageViews: 91, pagesPerVisitor: 1.9 }, visitorSources: [['Direct or saved link', 30], ['Bing', 11], ['Google', 7]], repvera: { answerViews: 5, profileClicks: 2, callClicks: 0, byPage: [] }, topPages: [['/', 31], ['/guides/best-resume-tools', 12]], funnel: { toolAttempts: 0, toolSuccesses: 0, emailCaptures: 3, checkoutStarts: 0, paymentSuccesses: 0, conversionRates: {} }, costDollars: '0.00', costCents: 0, byTool: {}, byBlockReason: {}, byDay: {}, uniquesByDay: {}, visitorNeeds: [], recentEvents: [], generatedAt: 'example', eventCount: 0 }

if (typeof window !== 'undefined') {
  const real = window.fetch.bind(window)
  const answer = (body: unknown) => new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } })
  window.fetch = async (input, init) => {
    const url = String(input instanceof Request ? input.url : input)
    if (!url.startsWith('/api/admin/')) return real(input, init)
    await new Promise((r) => setTimeout(r, 250))
    if (url.startsWith('/api/admin/stats')) return answer(stats)
    if (url.startsWith('/api/admin/newsletter')) return answer(empty ? { newsletter: [], updates: [], others: 0, unsubscribed: 0, checkedResend: false } : { newsletter, updates: newsletter.slice(0, 2).map((p, i) => ({ ...p, email: `example.updates${i + 1}@example.com`, from: 'Free job search page' })), others: 9, unsubscribed: 1, checkedResend: true })
    const body = JSON.parse(String(init?.body ?? '{}'))
    if (init?.method === 'PATCH') tools = tools.map((x) => (x.id === body.id ? { ...x, ...body } : x))
    if (init?.method === 'POST') tools = [{ ...t(tools.length + 1, body.product, body.category, body.ask, body.date || '2026-12-28', body.status, body.notes, body.note), website: body.website, name: body.name, email: body.email }, ...tools]
    return answer({ ok: true, tools: empty ? [] : tools })
  }
}

export default function DashboardExample() {
  const [phone, setPhone] = useState(0)
  useEffect(() => setPhone(Number(new URLSearchParams(window.location.search).get('phone')) || 0), [])
  // Checks phone widths: the same page in a narrow frame.
  if (phone) return <iframe title="Phone width" src="/dashboard-example" style={{ width: phone, height: 2600, border: 0, display: 'block' }} />
  return (
    <>
      <div style={{ background: '#FFD166', color: '#1A1A22', fontFamily: "'Figtree', sans-serif", fontWeight: 700, fontSize: 15, lineHeight: 1.45, padding: '12px 16px', textAlign: 'center' }}>
        Example only. Every tool, email and number here is made&nbsp;up.
      </div>
      <AdminPage />
    </>
  )
}
