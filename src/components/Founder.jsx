import { ArrowUpRight } from 'lucide-react'

export function Founder({ t }) {
  return (
    <section id="founder">
      <div className="wrap section family">
        <div>
          <p className="eyebrow">{t.nav.founder}</p>
          <h2>{t.story.title}</h2>
        </div>
        <div>
          {t.story.paragraphs.map(p => <p key={p}>{p}</p>)}
          <a className="text-link" href="https://yacoubseyni.com/#philosophy">
            {t.story.founder} <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}
