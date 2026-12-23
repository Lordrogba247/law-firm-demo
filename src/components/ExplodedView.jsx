import { useEffect, useRef, useState } from 'react'

/**
 * 1. EXPLODED VIEW
 * A layered "deal structure" diagram. Scroll progress (or the slider)
 * separates the layers in 3D — like an engineering exploded drawing —
 * revealing what sits inside a transaction. Pure CSS transforms driven
 * by one --explode variable (0 = assembled, 1 = fully exploded).
 */
const LAYERS = [
  { name: 'Closing & Execution', detail: 'Signatures, filings, funds flow', color: '#e8a33d' },
  { name: 'Definitive Agreements', detail: 'SPA, SHA, disclosure schedules', color: '#c97b2d' },
  { name: 'Due Diligence', detail: 'Title, tax, regulatory, litigation', color: '#2e6f8e' },
  { name: 'Structuring', detail: 'SPV, financing, tax efficiency', color: '#1d4e6e' },
  { name: 'Mandate & Strategy', detail: 'Objectives, risk appetite, timeline', color: '#12315e' },
]

export default function ExplodedView() {
  const [explode, setExplode] = useState(0)
  const [auto, setAuto] = useState(true)
  const ref = useRef(null)

  // Drive the explosion from scroll position while the section is on screen.
  useEffect(() => {
    if (!auto) return
    let raf = null
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = null
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const vh = window.innerHeight
        const progress = (vh - r.top) / (vh + r.height)
        setExplode(Math.min(1, Math.max(0, (progress - 0.25) / 0.5)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [auto])

  return (
    <section className="section exploded-section" id="process" ref={ref}>
      <div className="wrap exploded-grid">
        <div>
          <p className="eyebrow reveal">Our Process</p>
          <h2 className="section-title reveal">
            How a deal <em>comes together</em>
          </h2>
          <p className="section-lede reveal">
            Every transaction is built in layers. We manage each one, from
            mandate to closing, so nothing is left to chance.
          </p>
          <label className="explode-control reveal">
            <span>Overview</span>
            <input
              type="range"
              min="0"
              max="100"
              value={Math.round(explode * 100)}
              onChange={(e) => {
                setAuto(false)
                setExplode(e.target.value / 100)
              }}
              aria-label="Explore the layers of a transaction"
            />
            <span>Layer by layer</span>
          </label>
          {!auto && (
            <button className="text-btn" onClick={() => setAuto(true)}>
              ↺ Reset view
            </button>
          )}
          <ul className="layer-legend reveal">
            {LAYERS.map((l, i) => (
              <li key={l.name} style={{ opacity: 0.35 + explode * 0.65 }}>
                <i style={{ background: l.color }} />
                <strong>{l.name}</strong> — {l.detail}
                <span>{String(LAYERS.length - i).padStart(2, '0')}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="exploded-stage reveal"
          style={{ '--explode': explode }}
          aria-hidden="true"
        >
          <div className="exploded-stack">
            {LAYERS.map((l, i) => (
              <div
                key={l.name}
                className="exploded-layer"
                style={{
                  '--i': i,
                  '--mid': (LAYERS.length - 1) / 2,
                  background: `linear-gradient(135deg, ${l.color}, ${l.color}cc)`,
                }}
              >
                <span>{l.name}</span>
                <small>{l.detail}</small>
              </div>
            ))}
            <div className="exploded-axis" />
          </div>
        </div>
      </div>
    </section>
  )
}
