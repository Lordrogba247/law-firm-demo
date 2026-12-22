import { useEffect, useRef } from 'react'

/**
 * 6. PARTICLE PORTRAIT
 * Thousands of canvas particles assemble into a portrait silhouette
 * (sampled from an offscreen drawing of a partner bust + scales).
 * The cursor repels particles; they spring back home when it leaves.
 */
export default function ParticlePortrait() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const W = 560
    const H = 560
    canvas.width = W
    canvas.height = H

    // --- draw the silhouette to sample ---
    const off = document.createElement('canvas')
    off.width = W
    off.height = H
    const o = off.getContext('2d')
    o.fillStyle = '#fff'
    // head
    o.beginPath()
    o.arc(W / 2, 185, 88, 0, Math.PI * 2)
    o.fill()
    // hair sweep
    o.beginPath()
    o.ellipse(W / 2 - 8, 118, 92, 52, -0.15, Math.PI, Math.PI * 2)
    o.fill()
    // neck + shoulders / suit
    o.beginPath()
    o.moveTo(W / 2 - 34, 252)
    o.lineTo(W / 2 + 34, 252)
    o.lineTo(W / 2 + 44, 300)
    o.bezierCurveTo(W / 2 + 150, 322, W / 2 + 190, 392, W / 2 + 198, H)
    o.lineTo(W / 2 - 198, H)
    o.bezierCurveTo(W / 2 - 190, 392, W / 2 - 150, 322, W / 2 - 44, 300)
    o.closePath()
    o.fill()
    // carve the shirt V + tie out of the suit
    o.globalCompositeOperation = 'destination-out'
    o.beginPath()
    o.moveTo(W / 2 - 52, 298)
    o.lineTo(W / 2 + 52, 298)
    o.lineTo(W / 2, 452)
    o.closePath()
    o.fill()
    o.globalCompositeOperation = 'source-over'
    // tie
    o.beginPath()
    o.moveTo(W / 2 - 13, 306)
    o.lineTo(W / 2 + 13, 306)
    o.lineTo(W / 2 + 7, 430)
    o.lineTo(W / 2, 452)
    o.lineTo(W / 2 - 7, 430)
    o.closePath()
    o.fill()

    const data = o.getImageData(0, 0, W, H).data
    const gap = 5
    const particles = []
    for (let y = 0; y < H; y += gap) {
      for (let x = 0; x < W; x += gap) {
        if (data[(y * W + x) * 4 + 3] > 128) {
          particles.push({
            hx: x,
            hy: y,
            x: Math.random() * W,
            y: Math.random() * H,
            vx: 0,
            vy: 0,
            gold: Math.random() < 0.14,
          })
        }
      }
    }

    const mouse = { x: -9999, y: -9999 }
    let raf
    let running = true

    const tick = () => {
      if (!running) return
      ctx.clearRect(0, 0, W, H)
      for (const p of particles) {
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const d2 = dx * dx + dy * dy
        if (d2 < 8100) {
          const d = Math.sqrt(d2) || 1
          const f = ((90 - d) / 90) * 2.4
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }
        p.vx += (p.hx - p.x) * 0.045
        p.vy += (p.hy - p.y) * 0.045
        p.vx *= 0.82
        p.vy *= 0.82
        p.x += p.vx
        p.y += p.vy
        ctx.fillStyle = p.gold ? '#e8a33d' : '#d9e2f2'
        ctx.fillRect(p.x, p.y, 2.4, 2.4)
      }
      raf = requestAnimationFrame(tick)
    }

    // Only animate while on screen.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true
          tick()
        } else if (!e.isIntersecting) {
          running = false
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0.1 },
    )
    io.observe(canvas)
    tick()

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = ((e.clientX - r.left) / r.width) * W
      mouse.y = ((e.clientY - r.top) / r.height) * H
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <section className="section particle-section" id="about">
      <div className="wrap particle-grid">
        <div className="particle-frame reveal">
          <canvas ref={canvasRef} aria-label="Particle portrait of the managing partner. Move your cursor through it." />
          <span className="particle-caption">Funmi Adeyemi — Managing Partner, rendered in particles</span>
        </div>
        <div>
          <p className="eyebrow eyebrow-light reveal">06 · Particle Portrait</p>
          <h2 className="section-title light reveal">
            The people behind <em>the precedent</em>
          </h2>
          <p className="section-lede light reveal">
            Founded in Lagos in 2009, Adeyemi &amp; Hart has grown into a
            full-service practice trusted by banks, energy majors, airlines
            and the founders building what comes next.
          </p>
          <p className="body-copy light reveal">
            This portrait is not an image. It is roughly four thousand
            particles holding formation — disturb them with your cursor and
            watch the firm pull itself back together. That is, more or less,
            what we do for clients every day.
          </p>
          <ul className="tick-list reveal">
            <li>21 specialised practice areas</li>
            <li>Offices in Lagos, Abuja and London</li>
            <li>Member, International Bar Association</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
