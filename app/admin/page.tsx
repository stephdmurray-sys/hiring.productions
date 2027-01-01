'use client'

import { useEffect, useState } from 'react'
import { ADMIN_CSS } from './admin-css'
import { FrontRow } from './front-row'
import { NewsletterEmails, ToolsToReview } from './inbox'

/**
 * /admin: Stephanie's private dashboard for hiring.productions. First The
 * Front Row (./front-row.tsx), the tools waiting for her review and the newsletter emails (./inbox.tsx), then
 * the site numbers from /api/admin/stats: visitors, where they came from,
 * clicks over to RepVera, top pages and the tool funnel.
 *
 * Dec 28, 2026: the ADMIN_TOKEN code is gone. The middleware only lets a
 * browser signed in by email (lib/admin-auth.ts) reach this page, and the
 * stats endpoint checks the same session cookie.
 */
const RANGES = [
  { days: 1, label: 'Today' },
  { days: 7, label: '7 days' },
  { days: 14, label: '14 days' },
  { days: 30, label: '30 days' },
]

export default function AdminPage() {
  const [days, setDays] = useState(7)
  const [data, setData] = useState<Stats | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!document.querySelector('meta[name="robots"]')) {
      const meta = document.createElement('meta')
      meta.name = 'robots'
      meta.content = 'noindex, nofollow'
      document.head.appendChild(meta)
    }
    // The old code was kept here; clear it from this browser.
    try {
      window.localStorage.removeItem('hp_admin_token')
    } catch {
      // private mode
    }
  }, [])

  useEffect(() => {
    void fetchStats(days)
  }, [days])

  const fetchStats = async (d: number) => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/admin/stats?days=${d}`, { cache: 'no-store' })
      if (res.status === 401) {
        window.location.href = '/admin/sign-in'
        return
      }
      if (!res.ok) {
        setError(`The numbers didn't load (error ${res.status}). Try Refresh.`)
        setData(null)
        return
      }
      setData((await res.json()) as Stats)
    } catch {
      setError("The numbers didn't load. Check your connection and try Refresh.")
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    await fetch('/api/admin/sign-out', { method: 'POST' }).catch(() => null)
    window.location.href = '/admin/sign-in'
  }

  return (
    <main
      style={{
        background: '#0F0F12',
        color: '#F2F0FF',
        minHeight: '100vh',
        padding: 'clamp(28px, 5vw, 40px) clamp(16px, 4vw, 28px) 80px',
        fontFamily: "'Figtree', sans-serif",
      }}
    >
      <style>{ADMIN_CSS}</style>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <header style={{ marginBottom: 24, display: 'flex', gap: 16, alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 12,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#B9A4FF',
                marginBottom: 6,
              }}
            >
              hiring.productions
            </div>
            <h1
              style={{
                fontWeight: 900,
                fontSize: 'clamp(24px, 6.5vw, 38px)',
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
                margin: 0,
              }}
            >
              Your dashboard
            </h1>
          </div>
          <button type="button" className="adm-btn" style={{ flexShrink: 0 }} onClick={signOut}>
            Sign out
          </button>
        </header>

        <nav className="adm-jump" aria-label="On this page">
          <a href="#front-row">The Front Row</a>
          <a href="#tools">Tools to review</a>
          <a href="#newsletter">Newsletter</a>
          <a href="#numbers">Numbers</a>
        </nav>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginBottom: 56 }}>
          <FrontRow />
          <ToolsToReview />
          <NewsletterEmails />
        </div>

        <h2 id="numbers" className="adm-h2" style={{ margin: '0 0 16px', scrollMarginTop: 24 }}>
          {days === 1 ? 'Your site today' : `Your site, last ${days} days`}
        </h2>
        <div role="group" aria-label="Time range" style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
          {RANGES.map((r) => (
            <button
              key={r.days}
              type="button"
              className="adm-btn"
              aria-pressed={r.days === days}
              onClick={() => setDays(r.days)}
            >
              {r.label}
            </button>
          ))}
          <button type="button" className="adm-btn" onClick={() => fetchStats(days)} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              padding: '12px 14px',
              background: 'rgba(255,79,106,0.10)',
              border: '1px solid rgba(255,79,106,0.35)',
              borderRadius: 8,
              color: '#FFB3C0',
              fontSize: 14,
              marginBottom: 24,
            }}
          >
            {error}
          </div>
        )}

        {!data && !error && <div style={{ color: '#B4B3C7', fontSize: 14 }}>Loading your numbers...</div>}
        {data && <StatsView data={data} />}
      </div>
    </main>
  )
}


function StatsView({ data }: { data: Stats }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Visitors — the headline metric */}
      <Section title="Visitors">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
          <FunnelCard label="Today" value={data.visitors.today} accent="#5EE6A8" />
          <FunnelCard label="Yesterday" value={data.visitors.yesterday} />
          <FunnelCard label="Visitors in this range" value={data.visitors.uniqueInWindow} />
          <FunnelCard label="Total page views" value={data.visitors.pageViews} />
          <FunnelCard
            label="Pages per visitor"
            value={data.visitors.pagesPerVisitor ?? 0}
            accent="#A78BFA"
          />
        </div>
      </Section>

      {/* Where visitors came from */}
      <Section title="Where visitors came from">
        <SimpleTable
          rows={(data.visitorSources ?? []).map(([source, count]) => [source, count.toString()])}
          headers={['Source', 'Visitors']}
        />
      </Section>

      {/* Clicks over to RepVera */}
      <Section title="Clicks over to RepVera">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
          <FunnelCard label="Saw the RepVera answer" value={data.repvera?.answerViews ?? 0} />
          <FunnelCard label="Clicked over to RepVera" value={data.repvera?.profileClicks ?? 0} accent="#5EE6A8" />
          <FunnelCard label="Clicked to book a call" value={data.repvera?.callClicks ?? 0} />
        </div>
        {(data.repvera?.byPage?.length ?? 0) > 0 && (
          <div style={{ marginTop: 18 }}>
            <SimpleTable rows={data.repvera!.byPage!.map(([page, count]) => [page, count.toString()])} headers={['Clicked from', 'Clicks']} />
          </div>
        )}
      </Section>

      {/* Clicks over to VoiceaRoo */}
      <Section title="Clicks over to VoiceaRoo">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
          <FunnelCard label="Clicked over to VoiceaRoo" value={data.voicearoo?.clicks ?? 0} accent="#5EE6A8" />
        </div>
        {(data.voicearoo?.byPage?.length ?? 0) > 0 && (
          <div style={{ marginTop: 18 }}>
            <SimpleTable rows={data.voicearoo!.byPage!.map(([page, count]) => [page, count.toString()])} headers={['Clicked from', 'Clicks']} />
          </div>
        )}
      </Section>

      {/* Top pages */}
      <Section title="Most-visited pages">
        <SimpleTable
          rows={data.topPages.map(([path, count]) => [path, count.toString()])}
          headers={['Page', 'Views']}
        />
      </Section>

      {/* Funnel */}
      <Section title="Free tools to paid">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
          <FunnelCard label="Tool attempts" value={data.funnel.toolAttempts} />
          <FunnelCard label="Tool successes" value={data.funnel.toolSuccesses} />
          <FunnelCard label="Email captures" value={data.funnel.emailCaptures} />
          <FunnelCard label="Checkout starts" value={data.funnel.checkoutStarts} />
          <FunnelCard label="Payments" value={data.funnel.paymentSuccesses} accent="#5EE6A8" />
        </div>
        <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <RateCard label="Tries that worked" pct={data.funnel.conversionRates.attemptToSuccess} />
          <RateCard label="Tool use to email" pct={data.funnel.conversionRates.toolToEmail} />
          <RateCard label="Tool use to checkout" pct={data.funnel.conversionRates.toolToCheckout} />
          <RateCard label="Checkout to payment" pct={data.funnel.conversionRates.checkoutToPayment} />
          <RateCard label="Tool use to payment" pct={data.funnel.conversionRates.toolToPayment} accent="#5EE6A8" />
        </div>
      </Section>

      {/* Spend — today vs $5 daily cap (the number that actually trips
          the budget guardrail). Pulled from the authoritative Redis
          spend keys in lib/usage.ts. The event-log-derived `costCents`
          below shows period-total from event entries, which may be
          lower if any tool runs predated the event-log shipping. */}
      {data.spend && (
        <Section title="AI spend today against the daily cap">
          <SpendMeter spend={data.spend} />
        </Section>
      )}

      {/* Event-log spend (period total, derived from logged events) */}
      <Section title={`AI spend in this range`}>
        <div
          style={{
            fontWeight: 900,
            fontSize: 'clamp(28px, 4vw, 38px)',
            background: 'linear-gradient(135deg, #6C47FF, #FF4F6A)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.02em',
          }}
        >
          ${data.costDollars}
        </div>
        <div style={{ color: '#9D9CB3', fontSize: 13.5 }}>
          Across {data.funnel.toolSuccesses.toLocaleString()} tool runs · avg{' '}
          {data.funnel.toolSuccesses > 0
            ? `$${(data.costCents / data.funnel.toolSuccesses / 100).toFixed(4)}`
            : 'None'}{' '}
          per run · derived from event-log entries
        </div>
      </Section>

      {/* By tool */}
      <Section title="Tool runs by tool">
        <SimpleTable
          rows={Object.entries(data.byTool)
            .sort((a, b) => b[1] - a[1])
            .map(([k, v]) => [k, v.toString()])}
          headers={['Tool', 'Runs']}
        />
      </Section>

      {/* Blocked reasons */}
      {Object.keys(data.byBlockReason).length > 0 && (
        <Section title="Why runs got blocked">
          <SimpleTable
            rows={Object.entries(data.byBlockReason).map(([k, v]) => [k, v.toString()])}
            headers={['Reason', 'Count']}
          />
        </Section>
      )}

      {/* By day */}
      <Section title="Daily timeline">
        <SimpleTable
          rows={Object.entries(data.byDay)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([day, types]) => [
              day,
              (data.uniquesByDay[day] ?? 0).toString(),
              (types.page_view ?? 0).toString(),
              (types.tool_run_success ?? 0).toString(),
              (types.email_capture ?? 0).toString(),
              (types.checkout_start ?? 0).toString(),
              (types.payment_success ?? 0).toString(),
            ])}
          headers={['Day', 'Visitors', 'Page views', 'Tool runs', 'Email', 'Checkout', 'Pay']}
        />
      </Section>

      {/* What visitors told the picker they're dealing with */}
      <Section title="Not on the picker's list: what visitors told us">
        <SimpleTable
          rows={(data.visitorNeeds ?? []).map((n) => [new Date(n.ts).toLocaleString(), n.side || 'None', n.text])}
          headers={['When', 'Side', 'What they said']}
        />
      </Section>

      {/* Recent events */}
      <Section title="Last 20 events">
        <SimpleTable
          rows={data.recentEvents.map((e) => [
            new Date(e.ts).toLocaleString(),
            e.type,
            e.toolId ?? 'None',
            e.tier ?? 'None',
            e.reason ?? e.source ?? 'None',
            e.costCents != null ? `${e.costCents}¢` : 'None',
          ])}
          headers={['When', 'Type', 'Tool', 'Tier', 'Reason / Source', 'Cost']}
        />
      </Section>

      <div style={{ color: '#8B8AA0', fontSize: 12, marginTop: 12 }}>
        Generated {data.generatedAt} · {data.eventCount.toLocaleString()} events in window
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section
      style={{
        background: '#14141B',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 14,
        padding: 24,
      }}
    >
      <h2
        style={{
          fontWeight: 800,
          fontSize: 11,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#A78BFA',
          margin: '0 0 16px 0',
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

function FunnelCard({ label, value, accent = '#F2F0FF' }: { label: string; value: number; accent?: string }) {
  return (
    <div
      style={{
        background: '#0F0F12',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 10,
        padding: '14px 16px',
      }}
    >
      <div style={{ fontSize: 12, color: '#8B8AA0', marginBottom: 6 }}>{label}</div>
      <div style={{ fontWeight: 900, fontSize: 26, color: accent, letterSpacing: '-0.01em' }}>
        {value.toLocaleString()}
      </div>
    </div>
  )
}

function RateCard({ label, pct, accent = '#A78BFA' }: { label: string; pct: number | null; accent?: string }) {
  return (
    <div
      style={{
        background: '#0F0F12',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 10,
        padding: '12px 14px',
      }}
    >
      <div style={{ fontSize: 11.5, color: '#8B8AA0', marginBottom: 4 }}>{label}</div>
      <div style={{ fontWeight: 800, fontSize: 17, color: accent }}>{pct == null ? 'None' : `${pct}%`}</div>
    </div>
  )
}

function SimpleTable({ rows, headers }: { rows: string[][]; headers: string[] }) {
  if (rows.length === 0) {
    return <div style={{ color: '#8B8AA0', fontSize: 13 }}>No data in this window.</div>
  }
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th
                key={h}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                  color: '#8B8AA0',
                  fontWeight: 700,
                  fontSize: 11.5,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td
                  key={j}
                  style={{
                    padding: '8px 10px',
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    color: '#F2F0FF',
                    fontFamily:
                      j === 0
                        ? 'inherit'
                        : '"SF Mono", "Roboto Mono", "Menlo", "Consolas", ui-monospace, monospace',
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * Today's authoritative Anthropic spend, rendered with a progress bar
 * against the $5/day budget cap. Colors shift coral as we approach
 * the cap so the threat is visible at a glance. The bar's underlying
 * number is what trips the kill switch in lib/usage.ts — so this is
 * the truth source, not the event-log-derived costCents above.
 */
function SpendMeter({ spend }: { spend: NonNullable<Stats['spend']> }) {
  const pct = Math.min(spend.pctOfBudget, 100)
  const anonPct = Math.round((spend.anonCutoffCents / spend.dailyBudgetCents) * 100)

  // Color shifts as spend approaches cap. 0-50% green (safe), 50-80%
  // lavender (watch), 80-95% coral (warn), 95%+ deep coral (cap imminent).
  const barColor =
    pct >= 95
      ? '#FF4F6A'
      : pct >= 80
      ? '#FF7A8A'
      : pct >= 50
      ? '#A78BFA'
      : '#5EE6A8'

  const warning =
    pct >= 95
      ? 'AT CAP — anon traffic blocked; only Pro runs proceeding.'
      : pct >= 80
      ? 'Approaching cap. Free tool throttling soon.'
      : pct >= Math.round((spend.anonCutoffCents / spend.dailyBudgetCents) * 100)
      ? `Past anon cutoff ($${spend.anonCutoffDollars}). Anon traffic now blocked; Pro reserve protected.`
      : null

  return (
    <div>
      {/* Big number + budget context */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6, flexWrap: 'wrap' }}>
        <div
          style={{
            fontWeight: 900,
            fontSize: 'clamp(38px, 5vw, 48px)',
            color: barColor,
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          ${spend.today.dollars}
        </div>
        <div style={{ fontWeight: 600, fontSize: 14, color: '#9D9CB3' }}>
          of ${spend.dailyBudgetDollars} daily cap · {pct}%
        </div>
      </div>

      {/* Progress bar with anon-cutoff tick */}
      <div
        style={{
          position: 'relative',
          height: 12,
          background: 'rgba(255,255,255,0.06)',
          borderRadius: 100,
          overflow: 'hidden',
          marginBottom: 12,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            width: `${pct}%`,
            background: barColor,
            transition: 'width 0.3s ease',
            borderRadius: 100,
          }}
        />
        {/* Anon-cutoff marker — small tick at the 90% mark ($4.50) */}
        <div
          style={{
            position: 'absolute',
            top: -2,
            bottom: -2,
            left: `${anonPct}%`,
            width: 2,
            background: 'rgba(255,255,255,0.4)',
          }}
          title="Anon cutoff"
        />
      </div>

      {/* Cap warning, only visible when relevant */}
      {warning && (
        <div
          style={{
            marginBottom: 12,
            padding: '8px 12px',
            background: 'rgba(255,79,106,0.10)',
            border: '1px solid rgba(255,79,106,0.32)',
            borderRadius: 8,
            fontSize: 13,
            color: '#FF8FA3',
            fontWeight: 700,
          }}
        >
          {warning}
        </div>
      )}

      {/* Context line */}
      <div style={{ color: '#9D9CB3', fontSize: 13, lineHeight: 1.55 }}>
        Yesterday: <strong style={{ color: '#F2F0FF' }}>${spend.yesterday.dollars}</strong> · Anon
        cutoff at <strong style={{ color: '#F2F0FF' }}>${spend.anonCutoffDollars}</strong>{' '}
        (white tick) · Hard cap at{' '}
        <strong style={{ color: '#F2F0FF' }}>${spend.dailyBudgetDollars}</strong>. This is the
        number that actually trips the budget guardrail.
      </div>
    </div>
  )
}
