import { BookOpen, HeartHandshake, School, UsersRound } from 'lucide-react'

const symbols = [School, BookOpen, UsersRound, HeartHandshake]

export function Impact({ t }) {
  return (
    <section id="impact" aria-label={t.nav.impact}>
      <dl className="stats wrap">
        {t.stats.map(([value, label], index) => {
          const Icon = symbols[index]
          return (
            <div className="stat" key={index}>
              <dt>{label}</dt>
              <dd><Icon aria-hidden="true" />{value}</dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
