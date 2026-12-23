const TEAM = [
  { name: 'Funmi Adeyemi', pos: 'center 12%', img: 'https://images.pexels.com/photos/1554755/pexels-photo-1554755.jpeg?auto=compress&cs=tinysrgb&w=700', role: 'Managing Partner', focus: 'Corporate & M&A', initials: 'FA', hue: 222 },
  { name: 'James Hart', pos: 'center 10%', img: 'https://images.pexels.com/photos/7841828/pexels-photo-7841828.jpeg?auto=compress&cs=tinysrgb&w=700', role: 'Senior Partner', focus: 'Energy & Projects', initials: 'JH', hue: 32 },
  { name: 'Chiamaka Osei', pos: '62% 18%', img: 'https://images.pexels.com/photos/8547396/pexels-photo-8547396.jpeg?auto=compress&cs=tinysrgb&w=700', role: 'Partner', focus: 'Dispute Resolution', initials: 'CO', hue: 160 },
  { name: 'Tunde Bakare', pos: '80% 12%', img: 'https://images.pexels.com/photos/6077859/pexels-photo-6077859.jpeg?auto=compress&cs=tinysrgb&w=700', role: 'Partner', focus: 'Banking & Finance', initials: 'TB', hue: 262 },
]

const QUOTES = [
  {
    quote:
      'They structured a cross-border acquisition that two other firms called impossible. Calm, precise, and always three moves ahead.',
    who: 'General Counsel, Tier-1 Nigerian bank',
  },
  {
    quote:
      'The arbitration team turned a nine-figure exposure into a settlement we could actually live with.',
    who: 'CEO, upstream energy company',
  },
  {
    quote:
      'Board-ready advice, delivered at founder speed. Adeyemi & Hart is simply who we call first.',
    who: 'Founder, Lagos fintech unicorn',
  },
]

export default function People() {
  return (
    <>
      <section className="section" id="people">
        <div className="wrap">
          <p className="eyebrow reveal">Our People</p>
          <h2 className="section-title reveal">
            Partners you will <em>actually meet</em>
          </h2>
          <div className="team-grid">
            {TEAM.map((p, i) => (
              <article
                className="team-card reveal"
                key={p.name}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <div
                  className="team-avatar"
                  style={{
                    background: `linear-gradient(150deg, hsl(${p.hue} 55% 36%), hsl(${p.hue} 65% 18%))`,
                  }}
                >
                  <span aria-hidden="true">{p.initials}</span>
                  <img
                    className="team-photo"
                    src={p.img}
                    alt={`Portrait of ${p.name}, ${p.role}`}
                    loading="lazy"
                    style={{ objectPosition: p.pos }}
                  />
                  <div className="team-shade" aria-hidden="true" />
                </div>
                <h3>{p.name}</h3>
                <p className="team-role">{p.role}</p>
                <p className="team-focus">{p.focus}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section quotes-section">
        <div className="wrap">
          <p className="eyebrow reveal">Client Voices</p>
          <h2 className="section-title reveal">
            Trusted where it <em>matters most</em>
          </h2>
          <div className="quotes-grid">
            {QUOTES.map((q, i) => (
              <blockquote
                className="quote-card reveal"
                key={q.who}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="quote-mark" aria-hidden="true">“</span>
                <p>{q.quote}</p>
                <cite>{q.who}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
