import { useEffect, useState } from 'react'
import useReveal from './hooks/useReveal.js'
import HeroParallax from './components/HeroParallax.jsx'
import BeforeAfter from './components/BeforeAfter.jsx'
import ImageAccordion from './components/ImageAccordion.jsx'
import ExplodedView from './components/ExplodedView.jsx'
import LiquidDistortion from './components/LiquidDistortion.jsx'
import SpiralGallery from './components/SpiralGallery.jsx'
import ParticlePortrait from './components/ParticlePortrait.jsx'
import AsciiAnimation from './components/AsciiAnimation.jsx'
import DitherExplosion from './components/DitherExplosion.jsx'
import VenomButton from './components/VenomButton.jsx'
import Stats from './components/Stats.jsx'
import People from './components/People.jsx'

const NAV = [
  ['Practice', '#practice'],
  ['Process', '#process'],
  ['About', '#about'],
  ['Gallery', '#gallery'],
  ['People', '#people'],
]

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a className="nav-logo" href="#top">
        <span className="nav-seal">§</span>
        Adeyemi <em>&amp;</em> Hart <small>LLP</small>
      </a>
      <button
        className="nav-burger"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
      <div className={`nav-links${open ? ' open' : ''}`}>
        {NAV.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
          Get in touch
        </a>
      </div>
    </nav>
  )
}

function Marquee() {
  const items = [
    'Corporate & Commercial', 'Dispute Resolution', 'Energy & Natural Resources',
    'Banking & Finance', 'Real Estate', 'Tax & Transfer Pricing',
    'Aviation & Maritime', 'Media & Technology', 'Mergers & Acquisitions',
  ]
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span key={i}>{t} <i>§</i></span>
        ))}
      </div>
    </div>
  )
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="wrap contact-inner">
        <p className="eyebrow reveal">04 · Venom Button</p>
        <h2 className="section-title reveal">
          Have a matter <em>worth structuring?</em>
        </h2>
        <p className="section-lede reveal">
          The button below is alive. Hover it — the goo reaches for you.
          Then click it and tell us about your matter.
        </p>
        <div className="reveal">
          <VenomButton href="mailto:hello@example.com">Book a consultation</VenomButton>
        </div>
        <p className="contact-meta reveal">
          14 Adeola Odeku Street, Victoria Island, Lagos · +234 1 700 0000 ·
          hello@adeyemihart.example
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-logo">
            <span className="nav-seal">§</span> Adeyemi <em>&amp;</em> Hart LLP
          </p>
          <p className="footer-note">
            A fictional firm. This is a design demo built with React and plain
            CSS — ten animation techniques, zero animation libraries.
          </p>
        </div>
        <div>
          <h4>Animations in this demo</h4>
          <ul>
            <li>01 Exploded view</li>
            <li>02 Before / after hero</li>
            <li>03 Liquid distortion</li>
            <li>04 Venom button</li>
            <li>05 Spiral gallery</li>
          </ul>
        </div>
        <div>
          <h4>&nbsp;</h4>
          <ul>
            <li>06 Particle portrait</li>
            <li>07 Image accordion</li>
            <li>08 ASCII animation</li>
            <li>09 3D parallax</li>
            <li>10 Dither explosion</li>
          </ul>
        </div>
        <div>
          <h4>Offices</h4>
          <ul>
            <li>Lagos — Victoria Island</li>
            <li>Abuja — Maitama</li>
            <li>London — Mayfair</li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© 2026 Adeyemi &amp; Hart LLP (demo)</span>
        <span>Fiat justitia ruat caelum</span>
      </div>
    </footer>
  )
}

export default function App() {
  const ref = useReveal()
  return (
    <div id="top" ref={ref}>
      <Nav />
      <main>
        <HeroParallax />
        <Marquee />
        <BeforeAfter />
        <ImageAccordion />
        <Stats />
        <ExplodedView />
        <LiquidDistortion />
        <ParticlePortrait />
        <SpiralGallery />
        <AsciiAnimation />
        <DitherExplosion />
        <People />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
