import { useRef, useState } from 'react'

/**
 * 2. BEFORE / AFTER HERO
 * A drag slider wipes between two scenes: the "before" of a messy dispute
 * (scattered, desaturated, tilted documents) and the "after" of a resolved
 * matter (aligned, warm, ordered). Pointer events + clip-path.
 */
export default function BeforeAfter() {
  const [pos, setPos] = useState(55)
  const ref = useRef(null)
  const dragging = useRef(false)

  const update = (clientX) => {
    const r = ref.current.getBoundingClientRect()
    const pct = ((clientX - r.left) / r.width) * 100
    setPos(Math.min(96, Math.max(4, pct)))
  }

  return (
    <section className="section ba-section" id="transformation">
      <div className="wrap">
        <p className="eyebrow reveal">02 · Before / After</p>
        <h2 className="section-title reveal">
          From dispute <em>to resolution</em>
        </h2>
        <p className="section-lede reveal">
          Drag the handle. On the left, a matter in chaos. On the right, the
          same matter after Adeyemi &amp; Hart has structured it.
        </p>

        <div
          className="ba reveal"
          ref={ref}
          onPointerDown={(e) => {
            dragging.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            update(e.clientX)
          }}
          onPointerMove={(e) => dragging.current && update(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          role="slider"
          aria-label="Before and after comparison slider"
          aria-valuenow={Math.round(pos)}
          aria-valuemin="0"
          aria-valuemax="100"
          tabIndex="0"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPos((p) => Math.max(4, p - 4))
            if (e.key === 'ArrowRight') setPos((p) => Math.min(96, p + 4))
          }}
        >
          {/* AFTER (base layer) */}
          <div className="ba-scene ba-after">
            <div className="ba-docs ba-docs-neat">
              {['Settlement Agreement', 'Board Resolution', 'Executed Contract', 'Closing Memorandum'].map(
                (t, i) => (
                  <div className="ba-doc" key={t} style={{ '--i': i }}>
                    <span className="ba-doc-seal">§</span>
                    <strong>{t}</strong>
                    <i /><i /><i className="short" />
                    <em>Signed &amp; sealed</em>
                  </div>
                ),
              )}
            </div>
            <span className="ba-tag ba-tag-after">After — resolved</span>
          </div>

          {/* BEFORE (clipped layer) */}
          <div
            className="ba-scene ba-before"
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          >
            <div className="ba-docs ba-docs-messy">
              {['Demand Letter', 'Unanswered Notice', 'Conflicting Draft v7', 'Court Summons'].map(
                (t, i) => (
                  <div className="ba-doc" key={t} style={{ '--i': i }}>
                    <span className="ba-doc-seal">!</span>
                    <strong>{t}</strong>
                    <i /><i /><i className="short" />
                    <em>Overdue</em>
                  </div>
                ),
              )}
            </div>
            <span className="ba-tag ba-tag-before">Before — in dispute</span>
          </div>

          <div className="ba-handle" style={{ left: `${pos}%` }}>
            <span className="ba-knob">⇔</span>
          </div>
        </div>
      </div>
    </section>
  )
}
