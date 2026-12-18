import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Mission } from './components/Mission'
import { Impact } from './components/Impact'
import { Founder } from './components/Founder'
import { Gallery } from './components/Gallery'
import { Footer } from './components/Footer'
import { translations } from './data/translations'

function initialLanguage() {
  try {
    const saved = localStorage.getItem('halima-language')
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    // Browser storage may be blocked.
  }
  return navigator.language.startsWith('fr') ? 'fr' : 'en'
}

export default function App() {
  const [lang, setLang] = useState(initialLanguage)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = 'Projet Halima Seyni — ' + t.title
    document.querySelector('meta[name="description"]').content = t.hero.body
    try {
      localStorage.setItem('halima-language', lang)
    } catch {
      // Switching languages still works for this visit.
    }
  }, [lang, t])

  return (
    <>
      <a href="#content" className="skip">{t.skip}</a>
      <Navbar showGallery={() => setGalleryOpen(true)} lang={lang} setLang={setLang} t={t} />
      <main id="content">
        <Hero t={t}>
          <Gallery t={t} open={galleryOpen} setOpen={setGalleryOpen} />
        </Hero>
        <Impact t={t} />
        <Mission t={t} />
        <Founder t={t} />
      </main>
      <Footer t={t} />
    </>
  )
}
