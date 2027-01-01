import { NextRequest, NextResponse } from 'next/server'
import { readEvents, type LoggedEvent } from '@/lib/event-log'
import { SESSION_COOKIE, isValidSession } from '@/lib/admin-auth'
import {
  getRecentDailySpend,
  DAILY_BUDGET_CENTS,
  ANON_CUTOFF_CENTS,
  dayKey,
} from '@/lib/usage'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

/**
 * /api/admin/stats — the CTO observability endpoint.
 *
 * Returns a JSON snapshot of the funnel and operational state over a
 * configurable time window, for the /admin page.
 *
 * Auth: the hp_admin_session cookie from the email sign-in. 401 with no
 * body otherwise, so scrapers learn nothing.
 *
 * Response shape — all counts are inclusive of the time window:
 *   {
 *     periodDays: 7,
 *     eventCount: 423,
 *     byType: { tool_run_success: 120, tool_run_blocked: 12, ... },
 *     byDay: { "2026-05-13": { tool_run_success: 18, ... }, ... },
 *     byTool: { "recruiter-search-rank": 42, "linkedin-rewrite": 18, ... },
 *     byBlockReason: { "anon-limit": 8, "pro-required": 3, "budget-anon": 1 },
 *     funnel: {
 *       toolAttempts, toolSuccesses, toolBlocked,
 *       emailCaptures, checkoutStarts, paymentSuccesses,
 *       conversionRates: { ... derived percentages ... }
 *     },
 *     costCents, costDollars,
 *     recentEvents: [last 20 events for spot-checking],
 *   }
 */
export async function GET(request: NextRequest) {
  // ----- Auth ---------------------------------------------------------------
  // Dec 28, 2026: the signed-in dashboard browser only (see lib/admin-auth.ts).
  // 401 with no body otherwise.
  if (!(await isValidSession(request.cookies.get(SESSION_COOKIE)?.value))) {
    return new NextResponse(null, { status: 401 })
  }

  const { searchParams } = request.nextUrl

  // ----- Time window --------------------------------------------------------
  const daysParam = parseInt(searchParams.get('days') ?? '7', 10)
  const periodDays = Number.isFinite(daysParam) && daysParam > 0 && daysParam <= 30 ? daysParam : 7
  const now = Date.now()
  const since = now - periodDays * 24 * 60 * 60 * 1000

  // ----- Read + aggregate ---------------------------------------------------
  const events = await readEvents(since, now)

  const byType: Record<string, number> = {}
  const byDay: Record<string, Record<string, number>> = {}
  const byTool: Record<string, number> = {}
  const byBlockReason: Record<string, number> = {}
  const pageViewsByPath: Record<string, number> = {}
  // anonId set per day so we can compute distinct uniques per day.
  const uniquesByDay: Record<string, Set<string>> = {}
  // Distinct anonIds across the whole window for the headline visitor count.
  const uniqueVisitors = new Set<string>()
  // Where each visitor came from, judged by the first page view we saw
  // from them in this window (Stephanie asked Nov 28, 2026).
  const sourceByVisitor = new Map<string, string>()
  let costCents = 0

  for (const e of events) {
    byType[e.type] = (byType[e.type] ?? 0) + 1

    const dayKey = new Date(e.ts).toISOString().slice(0, 10)
    byDay[dayKey] = byDay[dayKey] ?? {}
    byDay[dayKey][e.type] = (byDay[dayKey][e.type] ?? 0) + 1

    if (e.toolId) {
      byTool[e.toolId] = (byTool[e.toolId] ?? 0) + 1
    }

    if (e.type === 'tool_run_blocked' && e.reason) {
      byBlockReason[e.reason] = (byBlockReason[e.reason] ?? 0) + 1
    }

    if (typeof e.costCents === 'number') {
      costCents += e.costCents
    }

    // Page-view aggregation. The meta dict on the event carries path +
    // anonId for page_view events specifically (see /api/track/view).
    if (e.type === 'page_view' && e.meta) {
      const path = (e.meta.path as string) ?? '(unknown)'
      pageViewsByPath[path] = (pageViewsByPath[path] ?? 0) + 1

      const anonId = (e.meta.anonId as string) ?? ''
      if (anonId) {
        if (!sourceByVisitor.has(anonId)) {
          sourceByVisitor.set(anonId, sourceFromReferrer((e.meta.referrer as string) ?? ''))
        }
        uniqueVisitors.add(anonId)
        uniquesByDay[dayKey] = uniquesByDay[dayKey] ?? new Set<string>()
        uniquesByDay[dayKey].add(anonId)
      }
    }
  }

  // Daily unique visitor counts — Set → number for JSON-safe output.
  const uniquesByDayCounts: Record<string, number> = {}
  for (const [day, set] of Object.entries(uniquesByDay)) {
    uniquesByDayCounts[day] = set.size
  }

  // Today / yesterday cuts for the headline cards.
  const today = new Date(now).toISOString().slice(0, 10)
  const yesterday = new Date(now - 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

  // Top 15 pages by view count — caps the table so high-traffic sites
  // don't blow up the JSON response.
  const topPages = Object.entries(pageViewsByPath)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)

  // Visitors per source, biggest first.
  const sourceCounts: Record<string, number> = {}
  for (const source of sourceByVisitor.values()) {
    sourceCounts[source] = (sourceCounts[source] ?? 0) + 1
  }
  const visitorSources = Object.entries(sourceCounts).sort((a, b) => b[1] - a[1])

  // Clicks over to RepVera (logged by TrackedLink through /api/track), and which page each came from.
  const repveraPages: Record<string, number> = {}
  for (const e of events) {
    if (e.type !== 'repvera_profile_click') continue
    const page = String(e.meta?.page ?? 'other')
    repveraPages[page] = (repveraPages[page] ?? 0) + 1
  }
  const repvera = {
    byPage: Object.entries(repveraPages).sort((a, b) => b[1] - a[1]),
    profileClicks: byType.repvera_profile_click ?? 0,
    callClicks: byType.repvera_call_click ?? 0,
    answerViews: byType.repvera_answer_view ?? 0,
  }

  // Clicks over to VoiceaRoo, and which page each came from ("-sample" is its sample careers page).
  const voicearooPages: Record<string, number> = {}
  for (const e of events) {
    if (e.type !== 'voicearoo_click') continue
    const page = String(e.meta?.page ?? 'other')
    voicearooPages[page] = (voicearooPages[page] ?? 0) + 1
  }
  const voicearoo = { clicks: byType.voicearoo_click ?? 0, byPage: Object.entries(voicearooPages).sort((a, b) => b[1] - a[1]) }

  // ----- Funnel -------------------------------------------------------------
  const toolAttempts = (byType.tool_run_success ?? 0) + (byType.tool_run_blocked ?? 0)
  const toolSuccesses = byType.tool_run_success ?? 0
  const toolBlocked = byType.tool_run_blocked ?? 0
  const emailCaptures = byType.email_capture ?? 0
  const checkoutStarts = byType.checkout_start ?? 0
  const paymentSuccesses = byType.payment_success ?? 0

  const pct = (numerator: number, denominator: number) =>
    denominator === 0 ? null : Math.round((numerator / denominator) * 1000) / 10

  // Last 20 events for spot-checking what's actually happening recently —
  // makes it easy to verify wiring without having to inspect Vercel logs.
  const recentEvents = events.slice(-20).reverse()

  const pageViewCount = byType.page_view ?? 0

  // Authoritative daily spend pulled from lib/usage.ts's Redis counters.
  // This is the SAME number the $5/day budget guardrail reads — it's the
  // truth source for "did we hit the cap." `spend:` keys carry a 48-hour
  // TTL so historical days zero out; we only get today + yesterday
  // reliably. The event-log-derived costCents earlier in the response
  // may diverge from this if any tool runs happened before the event
  // log was wired correctly (early days of /admin shipping).
  const recentSpend = await getRecentDailySpend(Math.max(2, periodDays))
  const todayKey = dayKey()
  const yesterdayKey = dayKey(new Date(now - 24 * 60 * 60 * 1000))
  const todaySpendCents = recentSpend[todayKey] ?? 0
  const yesterdaySpendCents = recentSpend[yesterdayKey] ?? 0

  return NextResponse.json({
    periodDays,
    generatedAt: new Date(now).toISOString(),
    eventCount: events.length,
    // Visitor summary — the headline metric. uniqueVisitors is the
    // distinct anon-cookie count across the whole window; today/yesterday
    // are the deltas the user actually wants to see at a glance.
    visitors: {
      uniqueInWindow: uniqueVisitors.size,
      today: uniquesByDayCounts[today] ?? 0,
      yesterday: uniquesByDayCounts[yesterday] ?? 0,
      pageViews: pageViewCount,
      // Pages-per-visitor: floor-divide signal of engagement depth.
      pagesPerVisitor:
        uniqueVisitors.size > 0
          ? Math.round((pageViewCount / uniqueVisitors.size) * 10) / 10
          : null,
    },
    uniquesByDay: uniquesByDayCounts,
    visitorSources,
    repvera,
    voicearoo,
    topPages,
    byType,
    byDay,
    byTool,
    byBlockReason,
    funnel: {
      toolAttempts,
      toolSuccesses,
      toolBlocked,
      emailCaptures,
      checkoutStarts,
      paymentSuccesses,
      conversionRates: {
        attemptToSuccess: pct(toolSuccesses, toolAttempts),
        toolToEmail: pct(emailCaptures, toolAttempts),
        toolToCheckout: pct(checkoutStarts, toolAttempts),
        checkoutToPayment: pct(paymentSuccesses, checkoutStarts),
        toolToPayment: pct(paymentSuccesses, toolAttempts),
      },
    },
    costCents,
    costDollars: (costCents / 100).toFixed(2),
    // Authoritative daily spend telemetry — this is what the budget
    // guardrail reads, so it's the number to watch for cap warnings.
    spend: {
      today: {
        cents: todaySpendCents,
        dollars: (todaySpendCents / 100).toFixed(2),
      },
      yesterday: {
        cents: yesterdaySpendCents,
        dollars: (yesterdaySpendCents / 100).toFixed(2),
      },
      dailyBudgetCents: DAILY_BUDGET_CENTS,
      dailyBudgetDollars: (DAILY_BUDGET_CENTS / 100).toFixed(2),
      anonCutoffCents: ANON_CUTOFF_CENTS,
      anonCutoffDollars: (ANON_CUTOFF_CENTS / 100).toFixed(2),
      // 0-100 — UI uses this to render a progress bar / warning.
      pctOfBudget: Math.round((todaySpendCents / DAILY_BUDGET_CENTS) * 100),
      // Reading recent N days for spend trend (most will be 0 due to TTL).
      byDay: recentSpend,
    },
    // What visitors said they're dealing with when it wasn't on the picker's list (newest first).
    visitorNeeds: events
      .filter((e: LoggedEvent) => e.type === 'picker_suggest')
      .slice(-50)
      .reverse()
      .map((e: LoggedEvent) => ({ ts: new Date(e.ts).toISOString(), side: String(e.meta?.side ?? ''), text: String(e.meta?.text ?? '') })),
    recentEvents: recentEvents.map((e: LoggedEvent) => ({
      type: e.type,
      ts: new Date(e.ts).toISOString(),
      toolId: e.toolId,
      tier: e.tier,
      reason: e.reason,
      source: e.source,
      costCents: e.costCents,
    })),
  })
}

/**
 * Turns a raw referrer into a plain source name for the dashboard.
 * Empty referrers and our own domain count as "Direct": the visitor typed
 * the address, used a saved link, or came from an app that hides it.
 */
function sourceFromReferrer(referrer: string): string {
  let host = ''
  try {
    host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, '')
  } catch {
    return 'Direct or saved link'
  }
  if (!host || host.endsWith('hiring.productions')) return 'Direct or saved link'
  if (/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/.test(host)) return 'AI assistants'
  if (/(^|\.)google\./.test(host)) return 'Google'
  if (/(^|\.)bing\.com$/.test(host)) return 'Bing'
  if (/(^|\.)(duckduckgo\.com|yahoo\.com|search\.brave\.com|ecosia\.org|baidu\.com|yandex\.(ru|com))$/.test(host)) return 'Other search engines'
  if (/(^|\.)(linkedin\.com|lnkd\.in)$/.test(host)) return 'LinkedIn'
  if (/(^|\.)(facebook\.com|fb\.com|instagram\.com)$/.test(host)) return 'Facebook or Instagram'
  if (/(^|\.)(t\.co|x\.com|twitter\.com)$/.test(host)) return 'X'
  if (/(^|\.)repvera\.com$/.test(host)) return 'RepVera'
  return host
}
