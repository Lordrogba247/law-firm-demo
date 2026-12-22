import { useEffect, useRef } from 'react'

/**
 * 8. ASCII ANIMATION
 * A living ASCII seascape: layered sine waves mapped to a character ramp,
 * with a giant "§" watermark whose brightness pulses through the field.
 * Rendered on canvas with a monospace font for crispness.
 */
const RAMP = ' .·:;+*x%#@'

export default function AsciiAnimation() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const COLS = 118
    const ROWS = 34
    const CELL_W = 10
    const CELL_H = 15
    canvas.width = COLS * CELL_W
    canvas.height = ROWS * CELL_H
    ctx.font = '600 13px "JetBrains Mono", monospace'
    ctx.textBaseline = 'top'

    // Pre-render the § mask to modulate brightness.
    const mask = document.createElement('canvas')
    mask.width = COLS
    mask.height = ROWS
    const m = mask.getContext('2d')
    m.fillStyle = '#fff'
    m.font = `900 ${ROWS * 1.15}px Georgia, serif`
    m.textAlign = 'center'
    m.textBaseline = 'middle'
    m.fillText('§', COLS / 2, ROWS / 2 + 1)
    const maskData = m.getImageData(0, 0, COLS, ROWS).data

    let raf
    let running = true
    let t = 0

    const frame = () => {
      if (!running) return
      t += 0.016
      ctx.fillStyle = '#07142a'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          const wave =
            Math.sin(x * 0.14 + t * 1.6) * 0.35 +
            Math.sin(y * 0.32 - t * 1.1) * 0.3 +
            Math.sin((x + y) * 0.07 + t * 0.7) * 0.35
          const inGlyph = maskData[(y * COLS + x) * 4 + 3] > 90
          let v = (wave + 1) / 2
          if (inGlyph) v = Math.min(1, v + 0.55 + Math.sin(t * 2) * 0.1)
          const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))]
          if (ch === ' ') continue
          ctx.fillStyle = inGlyph
            ? `rgba(232,163,61,${0.35 + v * 0.65})`
            : `rgba(140,170,220,${0.12 + v * 0.5})`
          ctx.fillText(ch, x * CELL_W, y * CELL_H)
        }
      }
      raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true
          frame()
        } else if (!e.isIntersecting) {
          running = false
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.1 },
    )
    io.observe(canvas)
    frame()
    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  return (
    <section className="section ascii-section" id="ascii">
      <div className="wrap">
        <p className="eyebrow eyebrow-light reveal">08 · ASCII Animation</p>
        <h2 className="section-title light reveal">
          The section sign, <em>in plain text</em>
        </h2>
        <p className="section-lede light reveal">
          Four thousand characters, three sine waves, one §. No images were
          harmed in this section.
        </p>
        <div className="ascii-frame reveal">
          <canvas ref={canvasRef} aria-label="Animated ASCII art of a section sign over waves" />
        </div>
      </div>
    </section>
  )
}
