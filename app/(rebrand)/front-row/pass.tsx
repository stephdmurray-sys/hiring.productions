import { FRONT_ROW, initials } from '@/lib/front-row-options'

/**
 * The Front Row's backstage pass. Stephanie's is purple with her photo. An
 * applicant's is a dark outline until she says yes, then it's purple, here
 * and in the email she sends them.
 */
export function Pass({ name, sub, state = '', photo = false, member = false, blank = false }: { name: string; sub: string; state?: string; photo?: boolean; member?: boolean; blank?: boolean }) {
  const purple = photo || member
  return (
    <div className={`fr-pass${purple ? '' : ' is-wait'}`} role="img" aria-label={`${FRONT_ROW} pass for ${name}. ${sub}. ${state}`}>
      <span className="fr-hole" />
      <div className="fr-stage">
        <svg viewBox="0 0 372 402" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {purple ? (
            <>
              <path d="M0 264H372" stroke="#1A1A22" strokeOpacity=".45" strokeWidth="3" />
              <circle cx="186" cy="264" r="156" fill="none" stroke="#C4B5FF" strokeWidth="5" />
              <circle cx="186" cy="264" r="134" fill="#C4B5FF" />
            </>
          ) : (
            <g fill="none" stroke="#8A8A9E" strokeWidth="2">
              <path d="M0 264H52M320 264H372" />
              <circle cx="186" cy="264" r="156" />
              <circle cx="186" cy="264" r="134" />
            </g>
          )}
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {photo ? <img src="/front-row/stephanie.webp" alt="" /> : <span className="fr-init">{blank ? '' : initials(name)}</span>}
      </div>
      <div className="fr-ptop">{FRONT_ROW}</div>
      <div className="fr-strip">
        <b className={name.length > 17 ? 'is-long' : undefined}>{name}</b>
        <span>
          <span>{sub}</span>
          <span>{state}</span>
        </span>
      </div>
    </div>
  )
}
