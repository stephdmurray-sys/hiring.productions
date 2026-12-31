'use client'

import { useEffect, useId, useState } from 'react'
import { Capture } from './capture'
import { cancelDates, longDay, parseDay, ymd, type CancelTool } from '@/lib/cancel-by'

/**
 * "When do I cancel?" on the pricing-trap pages (Dec 31, 2026). Pick the
 * tool and the day the trial started, and the page shows the day to cancel
 * by. The email sends that date with a calendar reminder attached. Only the
 * email is kept; the tool and the date are used for the email and dropped.
 * Styles: cancelByCss in widgets-css.ts.
 */
export function CancelBy({ tools, fixed }: { tools: CancelTool[]; fixed?: string }) {
  const id = useId()
  // Today in the visitor's own calendar, set after the page loads so the server's clock never decides it.
  const [today, setToday] = useState('')
  const [toolId, setToolId] = useState(fixed ?? tools[0]?.id ?? '')
  const [start, setStart] = useState('')
  useEffect(() => {
    const n = new Date()
    const d = ymd(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())))
    setToday(d)
    setStart((s) => s || d)
  }, [])
  const t = tools.find((x) => x.id === toolId)
  const day = parseDay(start)
  const dates = t && day ? cancelDates(day, t.trialDays) : null

  return (
    <div className="cb">
      <div className="cb-in">
        {!fixed && (
          <label className="cb-field" htmlFor={`${id}-tool`}>
            <span>Which tool?</span>
            <select id={`${id}-tool`} value={toolId} onChange={(e) => setToolId(e.target.value)}>
              {tools.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="cb-field" htmlFor={`${id}-start`}>
          <span>When did the trial start?</span>
          <input id={`${id}-start`} type="date" value={start} max={today || undefined} onChange={(e) => setStart(e.target.value)} />
        </label>
      </div>
      {t && dates && (
        <p className="cb-answer" aria-live="polite">
          Cancel {t.name} by <b>{longDay(dates.cancelBy)}</b>. The <span className="cb-nw">{t.trialDays}-day</span> trial ends {longDay(dates.ends)}, and the <span className="cb-nw">4-week</span> billing starts&nbsp;then.
        </p>
      )}
      {t && dates && (
        <Capture
          source="cancel_by"
          audience="candidate"
          promise="Get that date by email, with a calendar reminder attached, so you don’t have to remember it."
          cta="Email me the date"
          done={`Sent. Open the calendar file in the email to add the reminder for ${longDay(dates.cancelBy)}.`}
          extras={{ mail_tool: t.id, mail_start: start }}
          newsletter
        />
      )}
    </div>
  )
}
