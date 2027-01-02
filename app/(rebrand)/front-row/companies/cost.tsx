/**
 * What a wrong feature costs, one square an hour (Stephanie, Jan 2, 2027: "we need them to know the value").
 *
 * The math: 3 developers for 4 weeks of 40 hours is 480 hours. At the median U.S. pay for software developers,
 * $135,980 for 2,080 hours (Bureau of Labor Statistics, May 2025, page dated Nov 30, 2026), that's $31,380.
 * Pay only, so it leaves out benefits. Update it when the bureau publishes a new median, usually in spring.
 */
const SOURCE = 'https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm'
const COLS = 32
const HOURS = 480

const squares = (count: number, top: number) =>
  Array.from({ length: count }, (_, i) => `M${(i % COLS) * 15} ${top + Math.floor(i / COLS) * 15}h12v12h-12z`).join('')

export function Cost() {
  return (
    <figure className="fr-cost">
      <h2>
        <b>$31,000</b> could go to building the wrong&nbsp;feature.
      </h2>
      <svg viewBox="0 0 477 222" aria-hidden="true">
        <path d={squares(HOURS, 0)} className="is-build" />
      </svg>
      <p>
        <b>480 hours of development</b> 3 developers for 4&nbsp;weeks
      </p>
      <svg viewBox="0 0 477 12" aria-hidden="true">
        <path d={squares(5, 0)} className="is-ask" />
      </svg>
      <p>
        <b>5 hours of feedback</b> 5 talent leaders, 1&nbsp;hour&nbsp;each
      </p>
      <figcaption>
        Example based on median U.S. developer pay of $135,980 a&nbsp;year, before&nbsp;benefits.
        <a href={SOURCE} target="_blank" rel="noopener noreferrer">
          U.S. Bureau of Labor Statistics, May&nbsp;2025
        </a>
      </figcaption>
    </figure>
  )
}
