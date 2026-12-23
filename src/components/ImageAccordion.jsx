import { useState } from 'react'

/**
 * 7. IMAGE ACCORDION
 * Practice-area panels that expand on hover / focus / tap using flex-grow
 * transitions. Each panel is a real photograph (Pexels CDN, see
 * public/images/CREDITS.md) under a navy gradient, with the original hue gradient as
 * a fallback background while the photo loads.
 */
const AREAS = [
  {
    n: 'I',
    title: 'Corporate & Commercial',
    text: 'M&A, joint ventures, governance and the deals that move markets.',
    img: 'https://images.pexels.com/photos/7648016/pexels-photo-7648016.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Boardroom table set for a corporate meeting',
    hue: 'linear-gradient(160deg,#12315e,#0b1d3a 60%,#07142a)',
  },
  {
    n: 'II',
    title: 'Dispute Resolution',
    text: 'Litigation and arbitration before Nigerian courts and international tribunals.',
    img: 'https://images.pexels.com/photos/12564034/pexels-photo-12564034.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Neoclassical courthouse facade with columns',
    hue: 'linear-gradient(160deg,#7a3b12,#4a2208 60%,#2c1404)',
  },
  {
    n: 'III',
    title: 'Energy & Natural Resources',
    text: 'Oil, gas, power and renewables — licences, PSCs and project finance.',
    img: 'https://images.pexels.com/photos/34389695/pexels-photo-34389695.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Offshore oil rig silhouetted against an orange sunset',
    hue: 'linear-gradient(160deg,#0e4d3f,#083328 60%,#04211a)',
  },
  {
    n: 'IV',
    title: 'Banking & Finance',
    text: 'Syndicated lending, capital markets and regulatory compliance.',
    img: 'https://images.pexels.com/photos/10825009/pexels-photo-10825009.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Glass skyscraper facades seen from below',
    hue: 'linear-gradient(160deg,#3d2a6e,#241747 60%,#150d2e)',
  },
  {
    n: 'V',
    title: 'Real Estate & Construction',
    text: 'Title perfection, development finance and FIDIC-based contracts.',
    img: 'https://images.pexels.com/photos/24847334/pexels-photo-24847334.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Tower cranes over high-rise buildings under construction',
    hue: 'linear-gradient(160deg,#6e5a1e,#463a10 60%,#2b2308)',
  },
  {
    n: 'VI',
    title: 'Tax & Transfer Pricing',
    text: 'Structuring, audits and controversy management across jurisdictions.',
    img: 'https://images.pexels.com/photos/6928994/pexels-photo-6928994.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Tax documents, calendar and calculator on a desk',
    hue: 'linear-gradient(160deg,#6e1e3a,#461022 60%,#2b0a16)',
  },
]

export default function ImageAccordion() {
  const [active, setActive] = useState(0)

  return (
    <section className="section" id="practice">
      <div className="wrap">
        <p className="eyebrow reveal">Practice Areas</p>
        <h2 className="section-title reveal">
          What <em>we do</em>
        </h2>
        <p className="section-lede reveal">
          Six core practice areas, one standard: commercially minded advice, delivered with precision.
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
              <img className="acc-photo" src={a.img} alt={a.alt} loading="lazy" />
              <div className="acc-shade" aria-hidden="true" />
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
