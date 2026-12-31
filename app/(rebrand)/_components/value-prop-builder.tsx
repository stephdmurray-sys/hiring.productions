'use client'

import { useMemo, useState } from 'react'
import { article, valuePropLines, type VpSide } from '@/lib/value-prop-lines'
import { Capture } from './capture'

/**
 * The value proposition builder (Stephanie, Nov 15, 2026). The point is being
 * able to talk about yourself easily: "I'm known for..." It starts with what
 * other people say about working with you, so the line is theirs and saying it
 * doesn't feel like bragging. Out comes one line to say out loud, and how it
 * sounds at the moments people freeze ("Tell me about yourself", "What would
 * your last manager say about you?", "So, what do you do?").
 * The hiring version is the same idea for a team: "Our team is known for..."
 * Nothing here tells anyone what to put at the top of a resume.
 * Everything runs in the browser. Nothing typed is saved or sent anywhere.
 * Styles: value-prop-css.ts.
 */

type Side = VpSide

const STOP = new Set(
  `a an the and or but nor so yet for of in on at by to from with without within into onto over under up down out off about above below across after before during since until while because though although if then than as is am are was were be been being do does did doing done have has had having will would could should can may might must shall it its it's this that these those there here where when what which who whom whose why how all any both each few more most other some such no not only own same too very just also even ever never always often really quite rather still already again once every much many lot lots one two three first last next new old i me my mine myself we us our ours you your yours he him his she her hers they them their theirs i'm i've i'd you're we're they're he's she's it’s let lets get gets got getting make makes made making go goes went going come came see saw seen know knew known think thought say said says tell told give gave take took put use used using want wanted need needed like liked work worked working works job jobs role roles team teams company companies people person someone something anyone everyone everything anything nothing time times year years day days way ways thing things part well good great best better able sure felt feel feels really truly definitely absolutely always`
    .split(/\s+/)
    .filter(Boolean),
)

/** Describing words people use about someone they've worked with. */
const STRENGTH = new Set(
  `calm clear creative reliable organized organised thoughtful strategic curious kind honest direct collaborative detailed patient positive fast dependable proactive resourceful empathetic generous trusted steady sharp funny humble driven responsive flexible adaptable innovative analytical supportive accountable consistent transparent candid prepared insightful passionate pragmatic decisive fair warm energetic focused rigorous meticulous inclusive approachable diplomatic resilient grounded`
    .split(/\s+/)
    .filter(Boolean),
)

/** Words for the kind of person someone is to work with ("a great listener"). */
const PERSON = new Set(`leader mentor communicator listener teammate partner connector coach advocate champion collaborator organizer planner thinker problem-solver`.split(/\s+/))

const isDescribing = (w: string) => STRENGTH.has(w) || /(ful|ive|ous|able|ible|ic|ent|ant)$/.test(w)

interface Found {
  word: string
  lines: number
}

/** The words that repeat across what people said, describing words first. Names are left out. */
function findWords(text: string): Found[] {
  const lines = text
    .split(/\n+|(?<=[.!?])\s+/)
    .map((l) => l.trim())
    .filter(Boolean)
  const stats = new Map<string, { lines: Set<number>; count: number; proper: number }>()
  lines.forEach((line, li) => {
    const tokens = line.match(/[A-Za-z][A-Za-z'’-]+/g) ?? []
    tokens.forEach((raw, ti) => {
      const w = raw.toLowerCase().replace(/’/g, "'").replace(/'s$/, '').replace(/-+$/, '')
      if (w.length < 3 || STOP.has(w)) return
      const s = stats.get(w) ?? { lines: new Set<number>(), count: 0, proper: 0 }
      s.lines.add(li)
      s.count++
      if (ti > 0 && /^[A-Z]/.test(raw)) s.proper++
      stats.set(w, s)
    })
  })
  return [...stats.entries()]
    .filter(([, s]) => s.proper / s.count < 0.5)
    .map(([word, s]) => ({ word, lines: s.lines.size, score: s.lines.size * 3 + s.count + (isDescribing(word) || PERSON.has(word) ? 3 : 0) }))
    .sort((a, b) => b.score - a.score || a.word.localeCompare(b.word))
    .slice(0, 10)
    .map(({ word, lines }) => ({ word, lines }))
}

const and = (w: string[]) => (w.length > 1 ? `${w.slice(0, -1).join(', ')} and ${w[w.length - 1]}` : (w[0] ?? ''))

/** Picked words as the end of "known for…": "being calm and organized", "being a great listener". */
function knownFrom(words: string[]): string {
  if (!words.length) return ''
  const parts = words.map((w) => (PERSON.has(w) ? `${article(w)} ${w}` : w))
  return words.every((w) => isDescribing(w) || PERSON.has(w)) ? `being ${and(parts)}` : and(parts)
}

const COPY: Record<
  Side,
  { said: [string, string]; empty: string; known: [string, string]; so: [string, string]; role: [string, string]; start: string; main: string }
> = {
  seekers: {
    said: ['What do people say it’s like to work with you?', 'Paste a few lines, one per line: LinkedIn recommendations, review comments, thank-you notes, your RepVera receipts.'],
    empty: 'Paste a few lines above, and the words people repeat show up here.',
    known: ['Finish the sentence: I’m known for…', 'being calm when plans change'],
    so: ['What changes because of it? Finish: …so', 'launches still land on time'],
    role: ['What do you do?', 'Marketing manager'],
    start: 'I’m known for',
    main: 'Say it out loud a few times, until it sounds like you.',
  },
  hiring: {
    said: ['What does your team say it’s like to work here?', 'Paste a few lines, one per line: team shout-outs, stay interview notes, what people wrote in reviews.'],
    empty: 'Paste a few lines above, and the words your team repeats show up here.',
    known: ['Finish the sentence: Our team is known for…', 'being supportive and flexible'],
    so: ['What does that mean for the person who joins? Finish: …so', 'you’re never stuck waiting on an answer'],
    role: ['What’s the role?', 'Senior data analyst'],
    start: 'Our team is known for',
    main: 'Say it the same way at every step, from the job post to the offer.',
  },
}

export function ValuePropBuilder({
  side,
  noWords,
  proof,
}: {
  side: Side
  noWords?: { text: string; href: string; label: string }
  /** Under the line: it's your word until receipts back it up. */
  proof?: { text: string; href: string; label: string }
}) {
  const c = COPY[side]
  const [said, setSaid] = useState('')
  const [picked, setPicked] = useState<string[] | null>(null)
  const [known, setKnown] = useState('')
  const [knownEdited, setKnownEdited] = useState(false)
  const [so, setSo] = useState('')
  const [role, setRole] = useState('')
  const [copied, setCopied] = useState<number | null>(null)

  const found = useMemo(() => findWords(said), [said])
  const words = (picked ?? found.slice(0, 2).map((f) => f.word)).filter((w) => found.some((f) => f.word === w))
  const knownValue = knownEdited ? known : knownFrom(words)

  const { mainLine, moments, filled } = valuePropLines(side, knownValue, so, role)

  const toggle = (word: string) => {
    const cur = picked ?? found.slice(0, 2).map((f) => f.word)
    const next = cur.includes(word) ? cur.filter((x) => x !== word) : [...cur, word].slice(-2)
    setPicked(next)
    setKnownEdited(false)
  }

  const copy = async (i: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard can be blocked; the text is on screen to copy by hand.
    }
    setCopied(i)
    window.setTimeout(() => setCopied((n) => (n === i ? null : n)), 1600)
  }

  return (
    <div className={`vp vp-${side}`}>
      <div className="vp-in">
        <label className="vp-step">
          <span className="vp-n" aria-hidden="true">
            1
          </span>
          <span className="vp-q">{c.said[0]}</span>
          <textarea
            value={said}
            onChange={(e) => {
              setSaid(e.target.value)
              setPicked(null)
            }}
            placeholder={c.said[1]}
            rows={5}
            maxLength={4000}
          />
        </label>
        <div className="vp-words" aria-live="polite">
          <p className="vp-k">{found.length ? 'The words they use most. Pick up to two.' : c.empty}</p>
          {found.length > 0 && (
            <div className="vp-chips">
              {found.map((f) => (
                <button type="button" key={f.word} className="vp-chip" aria-pressed={words.includes(f.word)} onClick={() => toggle(f.word)}>
                  {f.word}
                  {f.lines > 1 && <span className="vp-times">×{f.lines}</span>}
                </button>
              ))}
            </div>
          )}
          {!found.length && noWords && (
            <p className="vp-none">
              {noWords.text}{' '}
              <a className="tl" href={noWords.href}>
                {noWords.label}
              </a>
            </p>
          )}
        </div>
        <label className="vp-step">
          <span className="vp-n" aria-hidden="true">
            2
          </span>
          <span className="vp-q">{c.known[0]}</span>
          <span className="vp-lead-in">
            <span className="vp-lead-k">{c.start}</span>
            <input
              type="text"
              value={knownValue}
              onChange={(e) => {
                setKnown(e.target.value)
                setKnownEdited(true)
              }}
              placeholder={c.known[1]}
              maxLength={120}
            />
          </span>
          <span className="vp-hint">
            {knownEdited && words.length ? (
              <button type="button" className="vp-reset" onClick={() => setKnownEdited(false)}>
                Start over from their words
              </button>
            ) : (
              'Their words fill this in. Change anything until it sounds like you.'
            )}
          </span>
        </label>
        <label className="vp-step">
          <span className="vp-n" aria-hidden="true">
            3
          </span>
          <span className="vp-q">{c.so[0]}</span>
          <span className="vp-lead-in">
            <span className="vp-lead-k">so</span>
            <input type="text" value={so} onChange={(e) => setSo(e.target.value)} placeholder={c.so[1]} maxLength={110} />
          </span>
        </label>
        <label className="vp-step">
          <span className="vp-n" aria-hidden="true">
            4
          </span>
          <span className="vp-q">{c.role[0]}</span>
          <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder={c.role[1]} maxLength={60} />
        </label>
        <p className="vp-private">It runs in your browser. Nothing you type is saved, and it’s only sent if you ask us to email it to&nbsp;you.</p>
      </div>

      <div className="vp-out">
        <div className="vp-main">
          <p className="vp-where">{side === 'seekers' ? 'Your line' : 'Your team’s line'}</p>
          <p className="vp-main-text">{mainLine}</p>
          <p className="vp-note">{c.main}</p>
          {proof && (
            <p className="vp-proof">
              {proof.text}{' '}
              <a className="tl" href={proof.href}>
                {proof.label} <span className="arr">&darr;</span>
              </a>
            </p>
          )}
          <button type="button" className="vp-copy" onClick={() => copy(-1, mainLine)}>
            {copied === -1 ? 'Copied' : 'Copy'}
          </button>
        </div>
        <p className="vp-out-k">{side === 'seekers' ? 'How it sounds when someone asks' : 'How it sounds at each step'}</p>
        <div className="vp-cards">
          {moments.map((o, i) => (
            <div className="vp-card" key={o.where}>
              <p className="vp-where">{o.where}</p>
              <p className="vp-text">{o.text}</p>
              <p className="vp-note">
                {o.note}
                {o.src && (
                  <>
                    {' '}
                    <a href={o.src.url} rel="nofollow noopener" target="_blank">
                      Source: {o.src.label}
                    </a>
                  </>
                )}
              </p>
              <button type="button" className="vp-copy" onClick={() => copy(i, o.text)}>
                {copied === i ? 'Copied' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
        {filled && (
          <div className="vp-capture">
            <Capture
              source={side === 'seekers' ? 'vp_seekers' : 'vp_hiring'}
              audience={side === 'seekers' ? 'candidate' : 'hiring'}
              promise={
                side === 'seekers'
                  ? 'Get your line and all four ways to say it by email, so they’re ready before your next interview.'
                  : 'Get your team’s line and all four ways to say it by email, ready for your next job post.'
              }
              cta={side === 'seekers' ? 'Email me my lines' : 'Email me our lines'}
              done={side === 'seekers' ? 'Sent. Your lines are in your inbox.' : 'Sent. Your team’s lines are in your inbox.'}
              extras={{ mail_known: knownValue.slice(0, 120), mail_so: so.slice(0, 110), mail_role: role.slice(0, 60) }}
              newsletter
            />
          </div>
        )}
      </div>
    </div>
  )
}
