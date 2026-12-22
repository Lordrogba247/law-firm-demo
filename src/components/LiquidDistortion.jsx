import { useEffect, useRef } from 'react'

/**
 * 3. LIQUID DISTORTION
 * An SVG feTurbulence + feDisplacementMap filter whose scale eases up on
 * hover and whose baseFrequency slowly breathes, so the showcase artwork
 * ripples like liquid glass. The turbulence seed drifts for a living feel.
 */
export default function LiquidDistortion() {
  const dispRef = useRef(null)
  const turbRef = useRef(null)
  const state = useRef({ scale: 0, target: 0, t: 0 })
  const raf = useRef(null)

  const loop = () => {
    const s = state.current
    s.t += 0.008
    s.scale += (s.target - s.scale) * 0.045
    if (dispRef.current) dispRef.current.setAttribute('scale', s.scale.toFixed(2))
    if (turbRef.current) {
      const fx = 0.008 + Math.sin(s.t) * 0.003
      const fy = 0.014 + Math.cos(s.t * 0.8) * 0.004
      turbRef.current.setAttribute('baseFrequency', `${fx.toFixed(4)} ${fy.toFixed(4)}`)
    }
    if (s.target > 0 || s.scale > 0.05) {
      raf.current = requestAnimationFrame(loop)
    } else {
      raf.current = null
    }
  }

  const start = (target) => {
    state.current.target = target
    if (!raf.current) raf.current = requestAnimationFrame(loop)
  }

  useEffect(() => () => raf.current && cancelAnimationFrame(raf.current), [])

  return (
    <section className="section liquid-section" id="showcase">
      <div className="wrap">
        <p className="eyebrow reveal">03 · Liquid Distortion</p>
        <h2 className="section-title reveal">
          Precedent, <em>made fluid</em>
        </h2>
        <p className="section-lede reveal">
          Hover the artwork. The law is not rigid — neither is this image.
          An SVG displacement filter melts it in real time.
        </p>

        <div
          className="liquid-frame reveal"
          onMouseEnter={() => start(46)}
          onMouseLeave={() => start(0)}
          onTouchStart={() => start(state.current.target ? 0 : 46)}
        >
          <svg className="liquid-art" viewBox="0 0 1200 560" role="img" aria-label="Abstract columns of justice artwork">
            <defs>
              <filter id="liquid-filter" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence
                  ref={turbRef}
                  type="fractalNoise"
                  baseFrequency="0.008 0.014"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                />
                <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="noise" scale="0" />
              </filter>
              <linearGradient id="liquid-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#16386b" />
                <stop offset="0.55" stopColor="#0b1d3a" />
                <stop offset="1" stopColor="#07142a" />
              </linearGradient>
              <linearGradient id="liquid-gold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#f4c46a" />
                <stop offset="1" stopColor="#c97b2d" />
              </linearGradient>
            </defs>
            <g filter="url(#liquid-filter)">
              <rect width="1200" height="560" fill="url(#liquid-sky)" />
              <circle cx="600" cy="215" r="150" fill="none" stroke="#e8a33d" strokeWidth="1.5" opacity="0.5" />
              <circle cx="600" cy="215" r="118" fill="none" stroke="#e8a33d" strokeWidth="1" opacity="0.3" />
              {/* pediment */}
              <path d="M300 190 L600 78 L900 190 Z" fill="url(#liquid-gold)" />
              <rect x="285" y="190" width="630" height="16" fill="#f4c46a" />
              {/* columns */}
              {[330, 445, 560, 675, 790].map((x) => (
                <g key={x}>
                  <rect x={x} y="222" width="34" height="210" fill="#e9e2d0" />
                  <rect x={x - 6} y="210" width="46" height="12" fill="#f4c46a" />
                  <rect x={x - 6} y="432" width="46" height="12" fill="#f4c46a" />
                  {[8, 17, 26].map((o) => (
                    <rect key={o} x={x + o} y="222" width="2.5" height="210" fill="#0b1d3a" opacity="0.18" />
                  ))}
                </g>
              ))}
              <rect x="270" y="452" width="660" height="18" fill="#e9e2d0" />
              <rect x="240" y="478" width="720" height="18" fill="#cbbfa3" />
              <text
                x="600"
                y="160"
                textAnchor="middle"
                fontFamily="Fraunces, Georgia, serif"
                fontSize="44"
                fill="#0b1d3a"
                fontWeight="700"
              >
                §
              </text>
              <text
                x="600"
                y="535"
                textAnchor="middle"
                fontFamily="Manrope, sans-serif"
                fontSize="19"
                letterSpacing="8"
                fill="#e9e2d0"
              >
                FIAT JUSTITIA
              </text>
            </g>
          </svg>
          <span className="liquid-hint">Hover to melt</span>
        </div>
      </div>
    </section>
  )
}
