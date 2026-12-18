import { ArrowDown, MapPin } from 'lucide-react'

export function Hero({ t, children }) {
  const { hero } = t
  return (
    <section className="hero wrap">
      <div className="intro">
        <p className="eyebrow"><MapPin size={17} />Maradi, Niger <span>•</span> {hero.since}</p>
        <h1>{hero.first}<br /><em>{hero.second}</em></h1>
        <p className="lede">{hero.body}</p>
        <div className="hero-links">
          <a className="button" href="#mission">{hero.cta} <ArrowDown size={19} /></a>
          <a className="story-link" href="#founder">{hero.story}</a>
        </div>
      </div>
      {children}
    </section>
  )
}
