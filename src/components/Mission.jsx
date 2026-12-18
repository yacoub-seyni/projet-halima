import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Dialog } from './Dialog'

export function Mission({ t }) {
  const [selected, setSelected] = useState(null)
  const active = t.missions[selected]

  return (
    <section className="section wrap missions" id="mission">
      <h2>{t.nav.mission}</h2>
      <div className="chapters" id="programs">
        {t.missions.map((mission, i) => (
          <article key={i}>
            <h3>{mission.name}</h3>
            <p className="status">{mission.status}</p>
            <p>{mission.body}</p>
            <button className="text-link" onClick={() => setSelected(i)} aria-haspopup="dialog">
              {t.more}<span className="sr-only"> · {mission.name}</span> <ArrowRight size={17} />
            </button>
          </article>
        ))}
      </div>
      {active && (
        <Dialog titleId="mission-title" closeLabel={t.close} className="detail" onDismiss={() => setSelected(null)}>
          <p className="eyebrow">{active.name}</p>
          <h2 id="mission-title">{active.title}</h2>
          {active.details.map(p => <p key={p}>{p}</p>)}
          <a className="button" href={`mailto:${t.email}?subject=${encodeURIComponent('Projet Halima Seyni — ' + active.name)}`}>
            {t.write} <ArrowUpRight size={17} />
          </a>
        </Dialog>
      )}
    </section>
  )
}
