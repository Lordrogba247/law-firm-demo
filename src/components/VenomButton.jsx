/**
 * 4. VENOM BUTTON
 * A gooey, liquid CTA. Blob pseudo-elements ooze out of the button on
 * hover and merge back through an SVG goo filter (blur + alpha contrast),
 * like a symbiote reaching for the cursor. Text stays crisp above it.
 */
export default function VenomButton({ href = '#contact', children = 'Book a consultation' }) {
  return (
    <span className="venom-wrap">
      {/* goo filter definition (rendered once per button, harmless) */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <filter id="venom-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <a className="venom-btn" href={href}>
        <span className="venom-blobs" aria-hidden="true">
          <i className="blob b1" />
          <i className="blob b2" />
          <i className="blob b3" />
          <i className="blob b4" />
          <i className="blob b5" />
          <i className="blob b6" />
        </span>
        <span className="venom-label">{children}</span>
      </a>
    </span>
  )
}
