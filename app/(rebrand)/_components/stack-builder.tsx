'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Logo } from './logo'
import { keepLast } from '@/lib/site-line'
import { Capture } from './capture'
import type { StackLane } from '@/lib/stack'
import { atsCost, bestPricedAts, cancelReminders, dayAfter, fmt, plural, round2, stackLines, stackQuery, stackTotals, starterPicks, type Line, type StackState } from '@/lib/stack-math'
import { SHRM_2025 } from './cost-per-hire'

/**
 * The stack builder: click a tool into each part of a job search (or a
 * hiring setup), and the bill updates as you go. One tool that covers
 * several parts is paid for once. Every price comes from lib/stack.ts,
 * which reads only what is on file; a tool with no published price says so
 * and is never added to a total. The whole stack lives in the address, so
 * a link opens the same stack.
 */

/** "#3, $540 a year" under an applicant tracking system, so nobody has to click one to learn it's a quote. */
const atsTag = (tag: string, cost: number | null, currency?: string) => `${tag.split(' ')[0]}, ${cost === null ? 'by quote' : `${fmt(cost, currency)} a year`}`

/** A price the way a receipt prints it: always with the cents, so the column lines up. */
const cents = (n: number, currency = 'USD') => `${currency === 'EUR' ? '\u20ac' : '$'}${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

/** The small print under an item: how it is paid for, or why it has no number. */
const lineNote = (l: Line) =>
  keepLast(l.how === 'Quote only' ? 'No published price. You ask for a quote' : l.how)

export function StackBuilder({ lane, initial, started = false, path }: { lane: StackLane; initial: StackState; started?: boolean; path: string }) {
  const [s, setS] = useState<StackState>(initial)
  const [note, setNote] = useState<string | null>(null)
  const [origin, setOrigin] = useState('')
  // Hiring: true while the system on screen is the one we picked, so it follows the team size until they pick their own.
  const [auto, setAuto] = useState(started)
  const side = lane.lane
  const L = useMemo(() => stackLines(lane, s), [lane, s])
  const query = stackQuery(lane, s)

  // Dates are worked out in the visitor's browser, from today.
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => {
    setOrigin(window.location.origin)
    setToday(new Date())
  }, [])
  // A tall bill on a short window sticks by its bottom edge, so the total and the buttons are never out of reach.
  const billRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const bill = billRef.current
    if (!bill || !('ResizeObserver' in window)) return
    const place = () => bill.style.setProperty('--sb-top', `${Math.min(20, window.innerHeight - bill.offsetHeight - 24)}px`)
    const ro = new ResizeObserver(place)
    ro.observe(bill)
    window.addEventListener('resize', place)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', place)
    }
  }, [])
  // Phones: a total bar along the bottom while the parts are on screen and the bill isn't.
  const [mini, setMini] = useState(false)
  useEffect(() => {
    const main = document.querySelector('.sb-main')
    const bill = document.getElementById('sb-bill')
    if (!main || !bill || !('IntersectionObserver' in window)) return
    let inMain = false
    let inBill = false
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === main) inMain = e.isIntersecting
        if (e.target === bill) inBill = e.isIntersecting
      }
      setMini(inMain && !inBill)
    })
    io.observe(main)
    io.observe(bill)
    return () => io.disconnect()
  }, [])
  // auto=1 only goes in their own address, never in a link they share or email.
  const address = side === 'hiring' && auto ? `${query}&auto=1` : query
  const opened = useRef(address)
  useEffect(() => {
    // Leave the address alone until something changes, so a link to a part of the page still lands there.
    if (opened.current === address) return
    opened.current = ''
    // Keep the stack in the address so a copied link opens the same stack.
    window.history.replaceState(null, '', `${path}?${address}#stack`)
  }, [path, address])

  const { usd, eur, forget, unpriced } = stackTotals(L)
  const filled = lane.slots.filter((x) => s.picks[x.id]?.length).length

  const set = (patch: Partial<StackState>) => {
    setNote(null)
    setS((x) => ({ ...x, ...patch }))
  }
  // A new team size can change what a system costs, so the one we picked is worked out again.
  const setSize = (patch: Partial<Pick<StackState, 'seats' | 'employees'>>) => {
    setNote(null)
    setS((x) => {
      const next = { ...x, ...patch }
      const best = auto ? bestPricedAts(lane, next) : undefined
      if (!best) return next
      const old = x.picks.ats ?? []
      return { ...next, picks: { ...x.picks, ats: [best] }, paid: [...x.paid.filter((id) => !old.includes(id)), best] }
    })
  }
  // One-tool parts: a click picks that tool (and replaces the last one). Add-any parts: a click adds or removes it.
  const pick = (slotId: string, id: string) => {
    const slot = lane.slots.find((x) => x.id === slotId)!
    const now = s.picks[slotId] ?? []
    if (slotId === 'ats') setAuto(false)
    const next = slot.multi ? (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]) : [id]
    set({ picks: { ...s.picks, [slotId]: next } })
  }
  const remove = (slotId: string, id: string) => {
    if (slotId === 'ats') setAuto(false)
    set({ picks: { ...s.picks, [slotId]: (s.picks[slotId] ?? []).filter((x) => x !== id) } })
  }
  const setPaid = (id: string, on: boolean) => {
    if (!on) setAuto(false)
    set({ paid: on ? [...new Set([...s.paid, id])] : s.paid.filter((x) => x !== id) })
  }

  // Make it free: every tool onto its free version, and a free tool in place of any that has none or no price.
  const freeVersion = () => {
    const picks: Record<string, string[]> = {}
    const swaps: string[] = []
    const swapIns: string[] = []
    for (const slot of lane.slots) {
      const ids = s.picks[slot.id] ?? []
      const out: string[] = []
      for (const id of ids) {
        const t = lane.tools[id]
        const isAts = side === 'hiring' && slot.id === 'ats'
        const hasFree = isAts ? !!t.plan?.freeTier : t.free === 'full' || t.free === 'limited' || t.free === 'site'
        // Only swap where there is a free tool for that part; RepVera, portfolios and sourcing stay as chosen.
        const keep = hasFree || (!isAts && slot.id !== 'fraud' && t.free === 'unknown')
        const alt = keep ? undefined : isAts ? slot.options.find((o) => lane.tools[o].plan?.freeTier) : slot.options.find((o) => ['full', 'site'].includes(lane.tools[o].free))
        if (alt && alt !== id) {
          if (!out.includes(alt)) out.push(alt)
          swaps.push(`${lane.tools[alt].name} for ${t.name}`)
          if (!swapIns.includes(lane.tools[alt].name)) swapIns.push(lane.tools[alt].name)
        } else if (!out.includes(id)) out.push(id)
      }
      if (out.length) picks[slot.id] = out
    }
    return { next: { ...s, picks, paid: [] as string[] }, swaps, swapIns }
  }
  const freeNow = freeVersion()
  const canFree = usd > 0 || freeNow.swaps.length > 0
  const freeAfter = stackTotals(stackLines(lane, freeNow.next))
  const freeTotal = freeAfter.usd
  const reminders = today ? cancelReminders(L, today) : null
  const downloadReminders = () => {
    if (!reminders) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([reminders], { type: 'text/calendar' }))
    a.download = 'cancel-reminders.ics'
    document.body.appendChild(a)
    a.click()
    a.remove()
    setNote('Reminders saved. Open the file to add them to your calendar: each one lands 2 days before a plan renews.')
  }
  const makeFree = () => {
    const { next, swaps } = freeVersion()
    const after = stackTotals(stackLines(lane, next))
    const saved = round2(usd - after.usd)
    setAuto(false)
    setS(next)
    setNote(
      `${swaps.length ? `Swapped in ${swaps.join(', ')}. ` : ''}${after.unpriced.length ? 'Everything with a published price' : 'Every tool'} is on a free version now${saved > 0 ? `: ${fmt(saved)} less ${side === 'seekers' ? `over ${plural(s.months, 'month')}` : 'a year'}` : ''}. The limits of each free version are under its name.`,
    )
  }

  // Nothing in the stack lists a price for this team (Dec 3, 2026: Workable at 21 to 50 employees showed a big "$0").
  // Show that plainly instead of a total of zero.
  // The same when the system is a quote and everything else is free: $0 would read as the price.
  const quoteOnly = side === 'hiring' && usd === 0 && eur === 0 && L.some((l) => l.cost === null && l.slots.includes('ats'))
  const noPrices = L.length > 0 && (quoteOnly || L.every((l) => l.cost === null))
  // Everything with a price is billed in euros: that is the total, not $0.
  const euros = usd === 0 && eur > 0
  const total = noPrices ? (!quoteOnly && L.every((l) => l.how === 'No price on file') ? 'No price on file' : 'Quote only') : euros ? cents(eur, 'EUR') : cents(usd)
  const window_ = side === 'seekers' ? `for ${plural(s.months, 'month')}` : 'a year'
  const url = `${origin}${path}?${query}`

  return (
    <div className={`sb sb-${side}`} id="stack">
      <div className="sb-main">
        <div className="sb-starters" role="group" aria-label="Starting points">
          {lane.starters.map((st) => (
            <button
              type="button"
              key={st.id}
              className={`sb-starter sb-starter-${st.id}`}
              aria-pressed={stackQuery(lane, { ...s, ...starterPicks(lane, st.id, s) }) === query}
              onClick={() => {
                setNote(null)
                setAuto(!!st.pricedAts)
                setS((x) => ({ ...x, ...starterPicks(lane, st.id, x) }))
              }}
            >
              {st.label}
            </button>
          ))}
          {filled > 0 && (
            <button type="button" className="sb-clear" onClick={() => {
                setAuto(false)
                set({ picks: {}, paid: [] })
              }}>
              Clear
            </button>
          )}
        </div>

        {side === 'seekers' ? (
          <div className="sb-control">
            <span className="sb-control-k" id="sb-months">
              How long do you expect to search?
            </span>
            <div className="sb-chips" role="radiogroup" aria-labelledby="sb-months">
              {[1, 3, 6, 12].map((m) => (
                <button type="button" role="radio" aria-checked={s.months === m} key={m} className="sb-chip" onClick={() => set({ months: m })}>
                  {plural(m, 'month')}
                </button>
              ))}
            </div>
            <input className="sb-range" type="range" min={1} max={12} value={s.months} aria-label="Months of searching" onChange={(e) => set({ months: Number(e.target.value) })} />
          </div>
        ) : (
          <div className="sb-control sb-control-2">
            <div>
              <span className="sb-control-k" id="sb-seats">
                Who will use it?
              </span>
              <div className="sb-chips" role="radiogroup" aria-labelledby="sb-seats">
                {lane.seats!.map((o) => (
                  <button type="button" role="radio" aria-checked={s.seats === o.value} key={o.value} className="sb-chip" onClick={() => setSize({ seats: o.value })}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="sb-control-k" id="sb-hires">
                How many hires a year?
              </span>
              <div className="sb-chips" role="radiogroup" aria-labelledby="sb-hires">
                {lane.hires!.map((n) => (
                  <button type="button" role="radio" aria-checked={s.hires === n} key={n} className="sb-chip" onClick={() => set({ hires: n })}>
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="sb-control-k" id="sb-emp">
                How many employees?
              </span>
              <div className="sb-chips" role="radiogroup" aria-labelledby="sb-emp">
                {lane.employees!.map((o) => (
                  <button type="button" role="radio" aria-checked={s.employees === o.value} key={o.value} className="sb-chip" onClick={() => setSize({ employees: o.value })}>
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {lane.slots.map((slot) => {
          const ids = s.picks[slot.id] ?? []
          const chosen = ids.map((id) => lane.tools[id]).filter(Boolean)
          // A tool already in the stack for another part that does this one too.
          const already = [...new Set(Object.entries(s.picks).flatMap(([k, list]) => (k === slot.id ? [] : list)))]
            .filter((id) => lane.tools[id]?.covers.includes(slot.id) && !ids.includes(id))
            .map((id) => lane.tools[id])
          return (
            <section className={`sb-slot${chosen.length ? ' sb-slot-on' : ''}`} key={slot.id} aria-labelledby={`sb-${slot.id}`}>
              <div className="sb-slot-head">
                <h3 id={`sb-${slot.id}`}>{slot.title}</h3>
                <span className="sb-slot-state">{slot.multi ? (chosen.length ? `${chosen.length} added` : 'Add any') : chosen.length ? chosen[0].name : 'Pick one'}</span>
              </div>
              <p className="sb-why">{keepLast(slot.why)}</p>
              {auto && slot.id === 'ats' && chosen[0] && (
                <p className="sb-auto">{keepLast(`${chosen[0].name} is the best rated system that lists a price for a team your size.`)}</p>
              )}
              {already.length > 0 && (
                <p className="sb-dupe">
                  {already.map((t) => (
                    <button type="button" key={t.id} onClick={() => pick(slot.id, t.id)}>
                      {t.name} is already in your stack and does this too. Use it here for nothing extra
                    </button>
                  ))}
                </p>
              )}
              <div className="sb-opts">
                {slot.options.map((id) => {
                  const t = lane.tools[id]
                  const on = ids.includes(id)
                  return (
                    <button type="button" key={id} className="sb-opt" aria-pressed={on} onClick={() => pick(slot.id, id)}>
                      <Logo domain={t.domain} name={t.name} size={34} />
                      <span className="sb-opt-t">
                        <b>{t.name}</b>
                        <small>{keepLast(slot.id === 'ats' ? atsTag(t.tag, atsCost(t, s, true).cost, t.plan?.currency) : t.tag)}</small>
                      </span>
                      {t.score !== null && <span className="sb-score">{t.score.toFixed(2)}</span>}
                      <span className="sb-mark" aria-hidden="true">
                        {on ? '\u2713' : '+'}
                      </span>
                    </button>
                  )
                })}
              </div>
              {chosen.map((t) => {
                const line = L.find((l) => l.tool.id === t.id)
                if (!line) return null
                return (
                  <div className="sb-detail" key={t.id}>
                    <p className="sb-detail-name">
                      <b>{t.name}</b>
                      <button type="button" className="sb-remove" onClick={() => remove(slot.id, t.id)}>
                        Remove
                      </button>
                    </p>
                    <p className="sb-free">{t.freeLine}</p>
                    {((side === 'seekers' && t.paid && (t.free === 'full' || t.free === 'limited')) || (side === 'hiring' && slot.id === 'ats' && t.plan?.freeTier)) && (
                      <div className="sb-toggle" role="radiogroup" aria-label={`${t.name}: free or paid`}>
                        <button type="button" role="radio" aria-checked={!s.paid.includes(t.id)} onClick={() => setPaid(t.id, false)}>
                          Free version
                        </button>
                        <button type="button" role="radio" aria-checked={s.paid.includes(t.id)} onClick={() => setPaid(t.id, true)}>
                          Paid plan
                        </button>
                      </div>
                    )}
                    <p className="sb-cost">
                      <b>{line.cost === null ? line.how : line.cost === 0 ? '$0' : fmt(line.cost, line.currency)}</b>
                      {line.cost !== null && line.cost > 0 && <span>{` ${window_}: ${line.how}`}</span>}
                    </p>
                    {line.renewsAfter !== undefined && !line.onFree && (
                      <p className="sb-renew">
                        {line.renewsAfter === null
                          ? 'Paid once. It never renews.'
                          : `It renews on day ${line.renewsAfter}${today ? `, around ${dayAfter(today, line.renewsAfter)} if you start today` : ''}. Cancel before then if your search is done.`}
                      </p>
                    )}
                    {t.renews4w && !line.onFree && (
                      <p className="sb-trap">
                        Bills every 4 weeks, so 13 charges a year. {t.trap && <a href={t.trap}>What {t.name} really costs</a>}
                      </p>
                    )}
                    <a className="tl" href={t.href} {...(t.external && t.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}>
                      {t.hrefLabel} <span className="arr">&rarr;</span>
                    </a>
                  </div>
                )
              })}
            </section>
          )
        })}
        {filled > 0 && mini && (
          <a className="sb-mini" href="#sb-bill">
            <span>{side === 'seekers' ? plural(s.months, 'month') : 'A year'}</span>
            <b className={noPrices ? 'sb-mini-words' : undefined}>{unpriced.length > 0 && !noPrices ? `${total}+` : total}</b>
            <span className="sb-mini-go">See the bill</span>
          </a>
        )}
      </div>

      <aside className="sb-bill" id="sb-bill" ref={billRef} aria-label="Your bill">
        {/* The bill is printed on the paper; anything you press sits under it. */}
        <div className="sb-paper" aria-live="polite">
          <span className="sb-sheet" aria-hidden="true" />
          <div className="sb-store">
            <b>hiring.productions</b>
            <span>{side === 'seekers' ? 'Your job search bill' : 'Your hiring stack bill'}</span>
            <span className="sb-date">{today ? today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '\u00a0'}</span>
          </div>
          {filled === 0 ? (
            <p className="sb-empty">{keepLast('Nothing on here yet. Click a tool into any part, or start from one of the stacks above.')}</p>
          ) : (
            <ul className="sb-lines">
              {L.map((l) => (
                <li key={l.tool.id}>
                  <span>
                    {l.tool.name}
                    {l.how !== 'No price on file' && <small>{lineNote(l)}</small>}
                    {l.slots.length > 1 && <small>{`Covers ${l.slots.length} parts, paid once`}</small>}
                  </span>
                  <b>{l.cost === null ? (l.how === 'No price on file' ? 'No price' : 'Quote') : cents(l.cost, l.cost === 0 && euros ? 'EUR' : l.currency)}</b>
                </li>
              ))}
            </ul>
          )}
          <div className="sb-total">
            <p className="sb-row sb-count">
              <span>Items</span>
              <b>{L.length}</b>
            </p>
            <p className="sb-row sb-sum">
              <span>Total</span>
              <b key={total} className={`sb-pop${noPrices ? ' sb-words' : ''}`}>
                {total}
              </b>
            </p>
            {unpriced.length > 0 && !noPrices && (
              <p className="sb-plusq">
                {unpriced.every((l) => l.how !== 'No price on file')
                  ? `+ ${unpriced.length === 1 ? 'a quote' : `${unpriced.length} quotes`}`
                  : `+ ${plural(unpriced.length, 'tool')} with no price`}
              </p>
            )}
            {eur > 0 && !euros && <p className="sb-plusq">{`+ ${cents(eur, 'EUR')} billed in euros`}</p>}
            {!noPrices && (
              <p className="sb-for">
                {side === 'seekers' ? `For ${plural(s.months, 'month')} of searching` : `For a year${euros ? ', billed in euros' : usd > 0 ? `, about ${fmt(Math.round(usd / 12))} a month` : ''}`}
              </p>
            )}
          </div>
          {side === 'seekers' && forget > usd && (
            <p className="sb-row sb-forget">
              <span>{'First year if you forget to\u00a0cancel'}</span>
              <b>{cents(forget)}</b>
            </p>
          )}
          {side === 'hiring' && usd > 0 && (
            <div className="sb-perhire">
              <p className="sb-row">
                <span>Tools per hire</span>
                <b>{cents(round2(usd / s.hires))}</b>
              </p>
              <p className="sb-for">
                {`At ${plural(s.hires, 'hire')} a year. SHRM’s 2025 median cost per hire, everything in: ${fmt(SHRM_2025.nonexecutive)}.`}{' '}
                <a href="/hiring-costs">Work out yours</a>
              </p>
            </div>
          )}
          {canFree && usd > freeTotal && (
            <div className="sb-save">
              <p className="sb-row">
                <span>{'Same parts, free\u00a0versions'}</span>
                <b>{cents(freeTotal)}</b>
              </p>
              {freeAfter.unpriced.length > 0 && <p className="sb-for sb-plus">{`+ ${plural(freeAfter.unpriced.length, 'tool')} with no price`}</p>}
              <p className="sb-row">
                <span>You’d keep</span>
                <b>{cents(round2(usd - freeTotal))}</b>
              </p>
            </div>
          )}
          <div className="sb-foot">
            <p className="sb-policy">{side === 'seekers' ? 'No refunds on cover\u00a0letters' : 'No refunds on bad\u00a0hires'}</p>
            <p className="sb-fine">{keepLast('Prices from each tool’s own pricing page, on file with every review. Nobody pays to be in a stack.')}</p>
          </div>
        </div>
        {canFree && unpriced.length > 0 && freeNow.swapIns.length > 0 && freeAfter.unpriced.length === 0 && freeTotal <= usd && (
          <p className="sb-swap">
            {`${noPrices ? 'Want a number now?' : 'Want the full number?'} Swap in ${freeNow.swapIns.map((n) => { const lim = Object.values(lane.tools).find((t) => t.name === n)?.plan?.freeTier; return lim ? `${n}’s free plan (${lim})` : `${n}’s free plan` }).join(' and ')}, and this stack comes to ${fmt(freeTotal)} ${side === 'seekers' ? `for ${plural(s.months, 'month')}` : 'a year'}.`}
          </p>
        )}
        {canFree && (
          <button type="button" className={`btn ${side === 'seekers' ? 'btn-indigo' : 'btn-coral'} sb-free-btn`} onClick={makeFree}>
            Make it free
          </button>
        )}
        {reminders && (
          <button type="button" className="sb-remind" onClick={downloadReminders}>
            {'Add cancel reminders to my\u00a0calendar'}
          </button>
        )}
        {note && (
          <p className="sb-note" role="status">
            {note}
          </p>
        )}
        {filled > 0 && origin && (
          <p className="sb-share">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(url)
                  setNote('Link copied. It opens this exact stack.')
                } catch {
                  setNote(url)
                }
              }}
            >
              Copy a link to this stack
            </button>
          </p>
        )}
      </aside>

      {filled > 0 && (
        <div className="sb-capture">
          <Capture
            source={side === 'seekers' ? 'stack_seekers' : 'stack_hiring'}
            audience={side === 'seekers' ? 'candidate' : 'hiring'}
            promise={side === 'seekers' ? 'Get this stack by email, and one note if a price in it changes.' : 'Get this stack by email, and one note if a price in it changes.'}
            cta="Email me my stack"
            done="Sent. Check your inbox for your stack and its link."
            extras={{ stack: query }}
          />
        </div>
      )}
    </div>
  )
}
