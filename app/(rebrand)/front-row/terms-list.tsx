import { TERMS } from '@/lib/front-row-terms'
import { KeepLast } from '../_components/keep-last'

/** The terms, word for word from lib/front-row-terms.ts. While they're a draft, the open questions show too. */
export function TermsList() {
  return (
    <>
      <p className="lead">{TERMS.intro}</p>
      {TERMS.draft && <p className="lead fr-open">This is a draft. It isn&rsquo;t in effect&nbsp;yet.</p>}
      <ol className="fr-terms">
        {TERMS.items.map((t) => (
          <li key={t.title}>
            <h3>{t.title}</h3>
            {t.body.map((p) => (
              <p key={p}>
                <KeepLast text={p} size={18} inset={76} ls={0} />
              </p>
            ))}
            {TERMS.draft && t.open && <p className="fr-open">Stephanie still has to decide: {t.open}</p>}
          </li>
        ))}
      </ol>
    </>
  )
}
