import { useEffect, useRef } from 'react'

/**
 * 5. SPIRAL GALLERY
 * Cards placed along an Archimedean spiral in 3D. Scrolling (or dragging)
 * rotates the whole spiral around its axis; each card counter-rotates to
 * stay readable. Driven by one --rot variable + per-card calc() in CSS.
 */
const CARDS = [
  'Lagos HQ', 'Abuja Office', 'The Library', 'Arbitration Suite',
  'Deal Room', 'Moot Court', 'Archives', 'Client Lounge',
  'The Atrium', 'Partner Floor', 'Research Lab', 'Rooftop Terrace',
]
const HUES = [222, 32, 160, 262, 45, 340, 200, 18, 140, 280, 210, 55]

export default function SpiralGallery() {
  const stageRef = useRef(null)
  const rot = useRef(0)
  const target = useRef(0)
  const raf = useRef(null)
  const drag = useRef(null)

  const loop = () => {
    rot.current += (target.current - rot.current) * 0.07
    if (stageRef.current) {
      stageRef.current.style.setProperty('--rot', rot.current.toFixed(2))
    }
    if (Math.abs(target.current - rot.current) > 0.01) {
      raf.current = requestAnimationFrame(loop)
    } else {
      raf.current = null
    }
  }
  const kick = () => {
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  useEffect(() => {
    const onScroll = () => {
      const el = stageRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      if (r.bottom < 0 || r.top > vh) return
      const progress = (vh - r.top) / (vh + r.height)
      target.current = progress * 540 - 180
      kick()
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section className="section spiral-section" id="gallery">
      <div className="wrap">
        <p className="eyebrow eyebrow-light reveal">05 · Spiral Gallery</p>
        <h2 className="section-title light reveal">
          Inside <em>the firm</em>
        </h2>
        <p className="section-lede light reveal">
          Scroll to wind the spiral. You can also grab and drag it.
        </p>
      </div>

      <div
        className="spiral-stage"
        ref={stageRef}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, rot: target.current }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!drag.current) return
          target.current = drag.current.rot + (e.clientX - drag.current.x) * 0.45
          kick()
        }}
        onPointerUp={() => (drag.current = null)}
        aria-label="Spiral gallery of firm spaces. Drag to rotate."
      >
        <div className="spiral-axis" aria-hidden="true" />
        {CARDS.map((name, i) => (
          <figure
            key={name}
            className="spiral-card"
            style={{
              '--i': i,
              '--n': CARDS.length,
              background: `linear-gradient(155deg, hsl(${HUES[i]} 55% 34%), hsl(${HUES[i]} 65% 16%))`,
            }}
          >
            <div className="acc-pattern" aria-hidden="true" />
            <span className="spiral-num">{String(i + 1).padStart(2, '0')}</span>
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
