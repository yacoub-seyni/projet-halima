import { ArrowUp, ArrowUpRight } from 'lucide-react'

export function Footer({ t }) {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="invitation">
          <h2>{t.contact.title}</h2>
          <p>{t.contact.line}</p>
          <a href={'mailto:' + t.email}>{t.email} <ArrowUpRight /></a>
        </div>
        <div className="credits">
          <span>© {new Date().getFullYear()} Projet Halima Seyni</span>
          <span>{t.title}</span>
          <a href="#top">{t.top} <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  )
}
