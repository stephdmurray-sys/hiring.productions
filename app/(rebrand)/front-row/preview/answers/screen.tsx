import { COMMENTS, TOOL } from '../project'

/** Where each pin sits on the screen below, in the same order as COMMENTS. */
const PINS = [
  [700, 38],
  [560, 190],
  [690, 326],
  [700, 438],
  [158, 262],
]

const Box = ({ y, label, value, link }: { y: number; label: string; value: string; link?: string }) => (
  <>
    <text x="222" y={y} className="sc-l">
      {label}
    </text>
    <rect x="222" y={y + 14} width={link ? 226 : 310} height="52" rx="8" className="sc-in" />
    <text x="240" y={y + 48}>{value}</text>
    {link && (
      <text x="466" y={y + 48} className="sc-a">
        {link}
      </text>
    )}
  </>
)

/** A made-up screen of a made-up tool, with a numbered pin on each spot someone commented on. */
export function Screen() {
  return (
    <svg className="sc" viewBox="0 0 740 540" role="img" aria-label={`A screen in ${TOOL} with a numbered pin on each of the ${COMMENTS.length} spots people commented on. The comments are listed next to it.`}>
      <rect x="2" y="2" width="716" height="536" rx="16" className="sc-page" />
      <path d="M2 72H718M192 72V538" className="sc-line" />
      <text x="28" y="46" className="sc-h">
        {TOOL}
      </text>
      <text x="430" y="45" className="sc-a">
        Allow calendar access
      </text>
      {['Interviews', 'Candidates', 'Reminders', 'Settings'].map((t, i) => (
        <text key={t} x="28" y={126 + i * 48} className={i ? '' : 'sc-on'}>
          {t}
        </text>
      ))}
      <text x="222" y="126" className="sc-h">
        New interview
      </text>
      <Box y={174} label="Interview type" value="Phone screen" />
      <Box y={286} label="Date and time" value="Thursday, 2 PM" link="Change the time" />
      <Box y={398} label="Who’s interviewing" value="Alex Kim" link="Connect a calendar" />
      {PINS.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="23" className="sc-pin" />
          <text x={x} y={y + 9} textAnchor="middle" className="sc-n">
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  )
}
