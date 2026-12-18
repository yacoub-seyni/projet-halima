import { useState } from 'react'
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react'
import ndouga from '../assets/ndouga_00.JPG'
import waagona from '../assets/waagona_00.JPG'
import { Dialog } from './Dialog'

const images = [ndouga, waagona]

export function Gallery({ t, open, setOpen }) {
  const [index, setIndex] = useState(0)
  const slide = t.photos[index]

  function move(delta) {
    setIndex(i => (i + delta + images.length) % images.length)
  }

  const controls = (captionId) => (
    <div className="controls">
      <button className="icon-button" aria-label={t.previous} onClick={() => move(-1)}><ArrowLeft size={20} /></button>
      <p id={captionId} aria-live="polite">
        <strong>{slide.location}</strong><span aria-hidden="true"> · </span>{slide.caption}
      </p>
      <button className="icon-button" aria-label={t.next} onClick={() => move(1)}><ArrowRight size={20} /></button>
    </div>
  )

  return (
    <section className="gallery" id="gallery" aria-label={t.gallery}>
      <button className="photo" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={t.gallery}>
        <img src={images[index]} alt={slide.alt} fetchPriority="high" />
        <span className="icon-button"><Maximize2 size={17} /></span>
      </button>
      <div className="photo-caption">{controls()}</div>
      {open && (
        <Dialog titleId="caption" closeLabel={t.close} onDismiss={() => setOpen(false)} className="lightbox"
          onKeyDown={e => {
            if (e.key === 'ArrowRight') move(1)
            if (e.key === 'ArrowLeft') move(-1)
          }}>
          <img src={images[index]} alt={slide.alt} />
          {controls('caption')}
        </Dialog>
      )}
    </section>
  )
}
