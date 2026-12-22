import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 21, suffix: '+', label: 'Practice areas' },
  { value: 340, suffix: '+', label: 'Clients served' },
  { value: 27, suffix: '', label: 'Countries reached' },
  { value: 99, suffix: '%', label: 'Client satisfaction' },
]

function Counter({ value, suffix, started }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!started) return
    let raf
    const t0 = performance.now()
    const dur = 1600
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(Math.round(value * eased))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [started, value])
  return (
    <span className="stat-num">
      {n}
      {suffix}
    </span>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="stats" ref={ref} aria-label="Firm statistics">
      <div className="wrap stats-grid">
        <p className="eyebrow eyebrow-light stats-eyebrow">By the numbers</p>
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <Counter value={s.value} suffix={s.suffix} started={started} />
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
