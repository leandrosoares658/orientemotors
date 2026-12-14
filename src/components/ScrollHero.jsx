import { useEffect, useRef, useState } from 'react'
import CarSilhouette from './CarSilhouette'
import { INVENTORY_PAGE, whatsappLink } from '../data'

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v))
const lerp = (a, b, t) => a + (b - a) * t
const easeOut = (t) => 1 - (1 - t) ** 3
const easeIn = (t) => t ** 3

// Posição horizontal do carro (em vw) conforme o "tempo local" da cena:
// -1 = cena seguinte ainda distante, 0 = cena no centro, 1 = cena já passou.
function carOffset(local) {
  if (local <= -0.6) return 120
  if (local < -0.08) return lerp(120, 0, easeOut((local + 0.6) / 0.52))
  if (local <= 0.1) return lerp(0, -3, (local + 0.08) / 0.18)
  if (local < 0.62) return lerp(-3, -135, easeIn((local - 0.1) / 0.52))
  return -135
}

function CarVisual({ scene }) {
  const [failed, setFailed] = useState(false)
  if (scene.image && !failed) {
    return <img className="car-photo" src={scene.image} alt="" onError={() => setFailed(true)} />
  }
  return <CarSilhouette type={scene.car.type} color={scene.car.color} />
}

// Hero preso na tela. Com `video`, a rolagem avança o vídeo quadro a quadro
// e os capítulos de texto trocam por cima. Sem vídeo, os carros em SVG
// entram pela direita e saem pela esquerda.
export default function ScrollHero({ scenes, video }) {
  const rootRef = useRef(null)
  const progressRef = useRef(null)
  const roadRef = useRef(null)
  const videoRef = useRef(null)
  const bgRefs = useRef([])
  const wordRefs = useRef([])
  const carRefs = useRef([])
  const copyRefs = useRef([])
  const railRefs = useRef([])
  const cueRef = useRef(null)
  const shadeRef = useRef(null)
  const finalRef = useRef(null)
  const n = scenes.length
  const hasVideo = Boolean(video?.src)
  // Capítulo final com `final: true` ganha uma etapa a mais de rolagem:
  // primeiro aparece o texto, depois ele sai e entram os botões.
  const hasFinal = Boolean(scenes[n - 1]?.final)
  const steps = n - 1 + (hasFinal ? 1 : 0)

  useEffect(() => {
    const root = rootRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wheels = carRefs.current.map((el) => (el ? [...el.querySelectorAll('.car-wheel')] : []))
    const videoEl = videoRef.current
    let frame = 0
    let carWidth = 1
    let videoTarget = 0
    let videoTime = 0

    const measure = () => {
      carWidth = carRefs.current[0]?.offsetWidth || 1
    }

    // Aproxima o tempo do vídeo do alvo aos poucos, para a rolagem ficar macia.
    const seekVideo = () => {
      if (!videoEl || !videoEl.duration) return false
      videoTime += (videoTarget - videoTime) * (reduced ? 1 : 0.18)
      if (Math.abs(videoTarget - videoTime) < 0.01) videoTime = videoTarget
      if (Math.abs(videoEl.currentTime - videoTime) > 1 / 60) videoEl.currentTime = videoTime
      return videoTime !== videoTarget
    }

    const update = () => {
      frame = 0
      const rect = root.getBoundingClientRect()
      const total = root.offsetHeight - window.innerHeight
      const p = clamp(-rect.top / total)
      const f = p * steps

      progressRef.current.style.transform = `scaleX(${p})`
      if (cueRef.current) cueRef.current.style.opacity = String(1 - clamp(p * 12))

      if (videoEl) {
        // O vídeo termina junto com o texto do último capítulo e fica parado enquanto os botões entram.
        videoTarget = clamp(f / (n - 1)) * Math.max(0, (videoEl.duration || 0) - 0.05)
      } else {
        const vw = window.innerWidth / 100
        const wheelRadius = (50 / 800) * carWidth
        roadRef.current.style.backgroundPosition = `${-f * 1400}px 0`

        scenes.forEach((scene, i) => {
          const local = f - i
          const bgOpacity = clamp(1 - (Math.abs(local) - 0.35) / 0.3)
          bgRefs.current[i].style.opacity = String(bgOpacity)
          wordRefs.current[i].style.transform = `translate3d(${-local * 30}vw, 0, 0)`

          const car = carRefs.current[i]
          const x = reduced ? 0 : carOffset(local)
          car.style.transform = `translate3d(${x}vw, 0, 0)`
          car.style.opacity = reduced ? String(bgOpacity) : '1'
          car.style.visibility = Math.abs(x) >= 120 && !reduced ? 'hidden' : 'visible'
          const rotation = ((-x * vw) / wheelRadius) * (180 / Math.PI)
          wheels[i].forEach((w) => {
            w.style.transform = `rotate(${rotation}deg)`
          })
        })
      }

      scenes.forEach((scene, i) => {
        const local = f - i
        const copy = copyRefs.current[i]
        railRefs.current[i]?.classList.toggle('is-active', Math.min(n - 1, Math.round(f)) === i)
        if (!copy) return
        const copyOpacity = clamp(1 - (Math.abs(local) - 0.1) / 0.2)
        copy.style.opacity = String(copyOpacity)
        copy.style.setProperty('--shift', `${local * -60}px`)
        copy.style.pointerEvents = copyOpacity > 0.5 ? 'auto' : 'none'
      })

      if (finalRef.current) {
        const local = f - (n - 1)
        const actionsOpacity = clamp((local - 0.4) / 0.3)
        finalRef.current.style.opacity = String(actionsOpacity)
        finalRef.current.style.setProperty('--shift', `${(1 - actionsOpacity) * 40}px`)
        finalRef.current.style.pointerEvents = actionsOpacity > 0.5 ? 'auto' : 'none'
      }

      // Com o primeiro capítulo sem texto, o escurecimento só entra junto do texto seguinte.
      if (shadeRef.current) {
        shadeRef.current.style.opacity = scenes[0]?.intro ? String(clamp((f - 0.3) / 0.4)) : '1'
      }

      if (seekVideo()) request()
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const onResize = () => {
      measure()
      request()
    }

    measure()
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', onResize)
    videoEl?.addEventListener('loadedmetadata', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', onResize)
      videoEl?.removeEventListener('loadedmetadata', request)
    }
  }, [n, steps, scenes, hasVideo])

  const goTo = (i) => {
    const root = rootRef.current
    const total = root.offsetHeight - window.innerHeight
    window.scrollTo({ top: root.offsetTop + (i / steps) * total, behavior: 'smooth' })
  }

  return (
    <section
      className={`hero${hasVideo ? ' hero--video' : ''}`}
      ref={rootRef}
      style={{ '--scenes': steps + 1 }}
      aria-label="Apresentação"
    >
      <div className="hero__stage">
        <div className="hero__progress">
          <span ref={progressRef} />
        </div>

        {hasVideo ? (
          <video
            ref={videoRef}
            className="hero__video"
            src={video.src}
            poster={video.poster}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden="true"
          />
        ) : (
          <>
            {scenes.map((scene, i) => (
              <div
                key={scene.word}
                className="hero-scene"
                ref={(el) => (bgRefs.current[i] = el)}
                style={{ '--tint': scene.tint }}
              >
                <span className="hero-scene__word" ref={(el) => (wordRefs.current[i] = el)}>
                  {scene.word}
                </span>
              </div>
            ))}

            <div className="hero__road" ref={roadRef} />

            <div className="hero__cars">
              {scenes.map((scene, i) => (
                <div
                  key={scene.word}
                  className={`hero-car${i === 0 ? ' hero-car--intro' : ''}`}
                  ref={(el) => (carRefs.current[i] = el)}
                >
                  <CarVisual scene={scene} />
                </div>
              ))}
            </div>
          </>
        )}

        <div className="hero__shade" ref={shadeRef} />

        <div className="hero__copies page-shell">
          {scenes.map((scene, i) => {
            const Heading = i === 0 ? 'h1' : 'h2'
            if (scene.intro) {
              return (
                <Heading key={scene.word} className="sr-only">
                  {scene.title.join(' ')}
                </Heading>
              )
            }
            return (
              <div key={scene.word} className="hero-copy" ref={(el) => (copyRefs.current[i] = el)}>
                <p className="hero-copy__eyebrow">
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {scene.eyebrow}
                </p>
                <Heading className="hero-copy__title">
                  {scene.title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </Heading>
                {scene.body && <p className="hero-copy__body">{scene.body}</p>}
                {scene.tags?.length > 0 && (
                  <ul className="hero-copy__tags">
                    {scene.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                {i === 0 && (
                  <div className="hero-copy__actions">
                    <a className="btn btn--accent" href={INVENTORY_PAGE}>
                      Ver estoque
                    </a>
                    <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noreferrer">
                      Falar no WhatsApp
                    </a>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {hasFinal && (
          <div className="hero-copy hero-copy--final" ref={finalRef}>
            <div className="hero-copy__actions">
              <a className="btn btn--accent" href={INVENTORY_PAGE}>
                Ver estoque
              </a>
              <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noreferrer">
                Falar no WhatsApp
              </a>
            </div>
          </div>
        )}

        <ol className="hero__rail" aria-label="Capítulos">
          {scenes.map((scene, i) => (
            <li key={scene.word}>
              <button
                type="button"
                ref={(el) => (railRefs.current[i] = el)}
                onClick={() => goTo(i)}
                aria-label={`Ir para o capítulo ${i + 1}`}
              >
                {String(i + 1).padStart(2, '0')}
              </button>
            </li>
          ))}
        </ol>

        <div className="hero__cue mono" ref={cueRef}>
          Role para explorar <span aria-hidden="true">↓</span>
        </div>
      </div>
    </section>
  )
}
