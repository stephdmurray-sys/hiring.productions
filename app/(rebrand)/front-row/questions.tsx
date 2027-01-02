import type { ReactNode } from 'react'
import { FRONT_ROW } from '@/lib/front-row-options'

export type Question = { q: string; a: ReactNode; open?: boolean }

/** Who's behind this, on both pages. It starts open: a founder who also built RepVera has to be easy to find. */
export const RUNS_IT: Question = {
  q: `Who runs ${FRONT_ROW}?`,
  a: <>Hiring.Productions. Our founder, Stephanie Murray, also built RepVera, so we don&rsquo;t accept companies that compete with&nbsp;RepVera.</>,
  open: true,
}

/** The questions at the bottom of both pages. */
export function Questions({ list }: { list: Question[] }) {
  return (
    <section className="wrap fr-sec fr-split" id="questions">
      <h2>Questions</h2>
      <div className="fr-qa">
        {list.map((x, i) => (
          <details key={x.q} open={i === 0 || x.open}>
            <summary>{x.q}</summary>
            <p>{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
