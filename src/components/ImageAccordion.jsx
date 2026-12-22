import { useState } from 'react'

/**
 * 7. IMAGE ACCORDION
 * Practice-area panels that expand on hover / focus / tap using flex-grow
 * transitions. Each panel is a rich CSS gradient scene (no external images,
 * so nothing can break) with an architectural line pattern overlay.
 */
const AREAS = [
  {
    n: 'I',
    title: 'Corporate & Commercial',
    text: 'M&A, joint ventures, governance and the deals that move markets.',
    hue: 'linear-gradient(160deg,#12315e,#0b1d3a 60%,#07142a)',
  },
  {
    n: 'II',
    title: 'Dispute Resolution',
    text: 'Litigation and arbitration before Nigerian courts and international tribunals.',
    hue: 'linear-gradient(160deg,#7a3b12,#4a2208 60%,#2c1404)',
  },
  {
    n: 'III',
    title: 'Energy & Natural Resources',
    text: 'Oil, gas, power and renewables — licences, PSCs and project finance.',
    hue: 'linear-gradient(160deg,#0e4d3f,#083328 60%,#04211a)',
  },
  {
    n: 'IV',
    title: 'Banking & Finance',
    text: 'Syndicated lending, capital markets and regulatory compliance.',
    hue: 'linear-gradient(160deg,#3d2a6e,#241747 60%,#150d2e)',
  },
  {
    n: 'V',
    title: 'Real Estate & Construction',
    text: 'Title perfection, development finance and FIDIC-based contracts.',
    hue: 'linear-gradient(160deg,#6e5a1e,#463a10 60%,#2b2308)',
  },
  {
    n: 'VI',
    title: 'Tax & Transfer Pricing',
    text: 'Structuring, audits and controversy management across jurisdictions.',
    hue: 'linear-gradient(160deg,#6e1e3a,#461022 60%,#2b0a16)',
  },
]

export default function ImageAccordion() {
  const [active, setActive] = useState(0)

  return (
    <section className="section" id="practice">
      <div className="wrap">
        <p className="eyebrow reveal">07 · Image Accordion</p>
        <h2 className="section-title reveal">
          What <em>we do</em>
        </h2>
        <p className="section-lede reveal">
          Six core practice areas. Hover, tap or tab through the volumes.
        </p>

        <div className="accordion reveal" onMouseLeave={() => setActive(0)}>
          {AREAS.map((a, i) => (
            <article
              key={a.title}
              className={`acc-panel${i === active ? ' open' : ''}`}
              style={{ background: a.hue }}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex="0"
              aria-label={a.title}
            >
              <div className="acc-pattern" aria-hidden="true" />
              <span className="acc-vol">VOL. {a.n}</span>
              <div className="acc-body">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
                <span className="acc-arrow" aria-hidden="true">→</span>
              </div>
              <span className="acc-spine" aria-hidden="true">{a.title}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
