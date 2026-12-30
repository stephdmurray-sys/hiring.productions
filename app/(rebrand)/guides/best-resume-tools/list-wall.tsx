'use client'

import { useState } from 'react'
import { Logo } from '@/app/(rebrand)/_components/logo'

/**
 * Every "best resume tool" list we read, as a wall of publisher logos. The
 * ones that pass the source bar are lit; the rest are dimmed. Point at or
 * tap a tile and the line under the wall says why it counts or doesn't.
 */

export interface WallList {
  id: string
  publication: string
  domain: string
  counts: boolean
  status: string
  reason: string
}

export function ListWall({ lists }: { lists: WallList[] }) {
  const first = lists.find((l) => l.counts) ?? lists[0]
  const [shown, setShown] = useState(first.id)
  const cur = lists.find((l) => l.id === shown) ?? first
  return (
    <div className="wall">
      <ul className="wall-tiles">
        {lists.map((l) => (
          <li key={l.id}>
            <button
              type="button"
              className={`wall-tile${l.counts ? ' lit' : ''}`}
              aria-pressed={shown === l.id}
              aria-controls="wall-why"
              onClick={() => setShown(l.id)}
              onMouseEnter={() => setShown(l.id)}
              onFocus={() => setShown(l.id)}
            >
              <Logo domain={l.domain} name={l.publication} size={40} />
              <span className="wall-name">{l.publication}</span>
              <span className="wall-status">{l.status}</span>
            </button>
          </li>
        ))}
      </ul>
      <p id="wall-why" className={`wall-why${cur.counts ? ' lit' : ''}`} aria-live="polite">
        <b>
          {cur.publication}: {cur.status.charAt(0).toLowerCase() + cur.status.slice(1)}.
        </b>{' '}
        {cur.reason}
      </p>
    </div>
  )
}
