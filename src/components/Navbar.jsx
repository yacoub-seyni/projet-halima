import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="/favicon.png" width="60" height="54" alt="" />
      Projet Halima Seyni
    </a>
  )
}

export function Navbar({ lang, setLang, t, showGallery }) {
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    function dismiss(e) {
      if (!header.current.contains(e.target)) setOpen(false)
    }
    function escape(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header id="top" ref={header} onClick={e => {
      if (e.target.closest('a')) setOpen(false)
    }}>
      <div className="wrap nav-inner">
        <Brand />
        <button className="menu" aria-expanded={open} aria-controls="navigation"
          ref={toggle} aria-label={open ? t.close : t.menu} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? 'open' : ''}>
          {Object.entries(t.nav).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
          <button aria-haspopup="dialog" onClick={() => {
            if (open) toggle.current.focus()
            setOpen(false)
            showGallery()
          }}>{t.galleryLink}</button>
          <a className="mobile-contact" href="#contact">{t.contact.title} <ArrowUpRight size={17} /></a>
        </nav>
        <div className="actions">
          <div className="language">
            <button lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
            <span aria-hidden="true">/</span>
            <button lang="fr" aria-label="Français" aria-pressed={lang === 'fr'} onClick={() => setLang('fr')}>FR</button>
          </div>
          <a className="button" href="#contact">{t.contact.title} <ArrowUpRight size={18} /></a>
        </div>
      </div>
    </header>
  )
}
