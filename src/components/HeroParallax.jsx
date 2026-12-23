import { useRef } from 'react'

/**
 * 9. 3D PARALLAX HERO
 * Mouse position is written to CSS variables; each layer translates and
 * tilts by a different amount (via calc() in CSS), giving real depth.
 * A requestAnimationFrame lerp keeps the motion buttery.
 */
export default function HeroParallax() {
  const ref = useRef(null)
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const raf = useRef(null)

  const loop = () => {
    const el = ref.current
    if (!el) return
    current.current.x += (target.current.x - current.current.x) * 0.06
    current.current.y += (target.current.y - current.current.y) * 0.06
    el.style.setProperty('--mx', current.current.x.toFixed(4))
    el.style.setProperty('--my', current.current.y.toFixed(4))
    if (
      Math.abs(target.current.x - current.current.x) > 0.0005 ||
      Math.abs(target.current.y - current.current.y) > 0.0005
    ) {
      raf.current = requestAnimationFrame(loop)
    } else {
      raf.current = null
    }
  }

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    target.current.x = ((e.clientX - r.left) / r.width - 0.5) * 2
    target.current.y = ((e.clientY - r.top) / r.height - 0.5) * 2
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  const onLeave = () => {
    target.current = { x: 0, y: 0 }
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  return (
    <header className="hero" ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}>
      {/* deepest layer: real Lagos photography, navy-graded in CSS */}
      <div className="hero-layer hero-photo" data-depth="photo" aria-hidden="true">
        <img src="https://images.pexels.com/photos/32656347/pexels-photo-32656347.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="" fetchPriority="high" />
      </div>

      {/* far layer: skyline silhouette */}
      <div className="hero-layer hero-skyline" data-depth="far" aria-hidden="true">
        <svg viewBox="0 0 1440 520" preserveAspectRatio="xMidYMax slice">
          <path
            d="M0 520 V360 h70 v-90 h55 v60 h60 V210 h80 v120 h50 V150 h90 v180 h65 v-70 h70 V190 h85 v140 h55 V120 h95 v210 h60 v-80 h75 V200 h80 v130 h50 V160 h90 v170 h65 v-60 h70 V230 h80 v100 h55 V520 Z"
            fill="currentColor"
          />
          {Array.from({ length: 90 }).map((_, i) => (
            <rect
              key={i}
              x={(i * 157) % 1420}
              y={170 + ((i * 89) % 300)}
              width="5"
              height="8"
              fill="#e8a33d"
              opacity={0.25 + ((i * 37) % 60) / 100}
            />
          ))}
        </svg>
      </div>

      {/* mid layer: giant outlined wordmark */}
      <div className="hero-layer hero-wordmark" data-depth="mid" aria-hidden="true">
        ADEYEMI&nbsp;&amp;&nbsp;HART
      </div>

      {/* floating practice chips */}
      <div className="hero-layer hero-chips" data-depth="near" aria-hidden="true">
        <span className="chip chip-a">Corporate &amp; Commercial</span>
        <span className="chip chip-b">Dispute Resolution</span>
        <span className="chip chip-c">Energy &amp; Natural Resources</span>
        <span className="chip chip-d">Tax &amp; Transfer Pricing</span>
      </div>

      {/* front layer: copy */}
      <div className="hero-layer hero-copy" data-depth="front">
        <p className="eyebrow eyebrow-light">Lagos · Abuja · London</p>
        <h1>
          Structuring
          <br />
          <em>Possibilities</em>
        </h1>
        <p className="hero-sub">
          A business law practice for companies shaping tomorrow, trusted on
          the transactions and disputes that define their future.
        </p>
        <div className="hero-ctas">
          <a className="btn btn-gold" href="#practice">Explore our practice</a>
          <a className="btn btn-ghost" href="#contact">Book a consultation</a>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span /> Scroll
      </div>
    </header>
  )
}
