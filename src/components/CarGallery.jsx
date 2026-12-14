import { useRef, useState } from 'react'

// Galeria de fotos do card do estoque.
// As fotos ficam numa faixa com rolagem horizontal "encaixada" (scroll-snap):
// no celular basta arrastar com o dedo; no desktop, as setas e os pontinhos levam a cada foto.
export default function CarGallery({ photos, name }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const total = photos.length

  const goTo = (i) => {
    const track = trackRef.current
    const next = (i + total) % total
    track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' })
  }

  const onScroll = () => {
    const track = trackRef.current
    const i = Math.round(track.scrollLeft / track.clientWidth)
    if (i !== index) setIndex(i)
  }

  return (
    <div className="gallery">
      <div className="gallery__track" ref={trackRef} onScroll={onScroll}>
        {photos.map((photo) => (
          <img
            key={photo.src}
            className="gallery__photo"
            src={photo.src}
            alt={`${name}: ${photo.alt}`}
            style={photo.position ? { objectPosition: photo.position } : undefined}
            loading="lazy"
            decoding="async"
            draggable="false"
          />
        ))}
      </div>

      {total > 1 && (
        <>
          <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => goTo(index - 1)} aria-label="Foto anterior">
            ‹
          </button>
          <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => goTo(index + 1)} aria-label="Próxima foto">
            ›
          </button>
          <div className="gallery__dots">
            {photos.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                className={i === index ? 'is-active' : undefined}
                onClick={() => goTo(i)}
                aria-label={`Ver foto ${i + 1}: ${photo.alt}`}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
          <span className="gallery__count mono" aria-hidden="true">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </>
      )}
    </div>
  )
}
