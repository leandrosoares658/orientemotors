import { useEffect, useState } from 'react'
import './App.css'
import ScrollHero from './components/ScrollHero'
import CarSilhouette from './components/CarSilhouette'
import CarGallery from './components/CarGallery'
import {
  BRANDS,
  CONTACT,
  FEATURES,
  HERO_SCENES,
  HERO_VIDEO,
  INVENTORY,
  NAV,
  REASONS,
  STEPS,
  whatsappLink,
} from './data'

const YEAR = new Date().getFullYear()
const pad = (n) => String(n).padStart(2, '0')

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    items.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Oriente Motors, início">
      <span className="logo__mark" aria-hidden="true" />
      <span className="logo__text">
        Oriente <em>Motors</em>
      </span>
    </a>
  )
}

function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <div className="header__inner page-shell">
        <Logo />
        <nav className="header__nav" aria-label="Navegação principal">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--accent btn--sm header__cta" href="#estoque">
          Encontrar meu carro
        </a>
        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

// `split`: título à esquerda; texto e link numa coluna à direita.
function SectionHead({ eyebrow, title, text, light, split, children }) {
  const heading = (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display">
        {title.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h2>
    </>
  )
  const side = (
    <>
      {text && <p className="section-head__text">{text}</p>}
      {children}
    </>
  )
  const classes = `section-head${light ? ' section-head--light' : ''}${split ? ' section-head--split' : ''}`
  return (
    <div className={classes} data-reveal>
      {split ? (
        <>
          <div className="section-head__main">{heading}</div>
          <div className="section-head__side">{side}</div>
        </>
      ) : (
        <>
          {heading}
          {side}
        </>
      )}
    </div>
  )
}

function BrandLogo({ brand }) {
  const [failed, setFailed] = useState(false)
  if (!brand.logos?.length || failed) {
    return <span className="marquee__name">{brand.name}</span>
  }
  return (
    <span className="marquee__logos" style={{ '--size': brand.size ?? 1 }}>
      {brand.logos.map((src, i) => (
        <img key={src} src={src} alt={i === 0 ? brand.name : ''} onError={() => setFailed(true)} />
      ))}
    </span>
  )
}

function BrandMarquee() {
  const list = [...BRANDS, ...BRANDS]
  return (
    <section className="marquee" aria-label="Marcas que trabalhamos">
      <div className="marquee__track">
        <ul>
          {list.map((brand, i) => (
            <li key={`${brand.name}-${i}`} aria-hidden={i >= BRANDS.length}>
              <BrandLogo brand={brand} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Inventory() {
  return (
    <section className="section section--light" id="estoque">
      <div className="page-shell">
        <SectionHead
          split
          eyebrow="Estoque"
          title={['Novidades que', 'acabaram de chegar.']}
          text="Veículos disponíveis agora na Oriente Motors, com versão, motorização e equipamentos informados de forma clara."
        >
          <a className="link-arrow" href={whatsappLink('Olá! Quero ver o estoque completo.')} target="_blank" rel="noreferrer">
            Ver estoque completo
          </a>
        </SectionHead>

        <div className="inventory-grid">
          {INVENTORY.map((car, i) => (
            <article className="car-card" key={car.model} data-reveal style={{ '--delay': `${(i % 3) * 90}ms` }}>
              {car.photos?.length ? (
                <div className="car-card__media car-card__media--photos">
                  <CarGallery photos={car.photos} name={`${car.brand} ${car.model}`} />
                </div>
              ) : (
                <div className="car-card__media">
                  <span className="car-card__brand">{car.brand}</span>
                  <CarSilhouette type={car.car.type} color={car.car.color} lights={false} />
                </div>
              )}
              <div className="car-card__body">
                <p className="mono car-card__meta">
                  {car.year} · {car.body}
                </p>
                <h3>
                  {car.brand} {car.model}
                </h3>
                <p className="car-card__trim">{car.trim}</p>
                <dl className="car-card__specs">
                  {Object.entries(car.specs).map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="car-card__foot">
                  <span>Preço sob consulta</span>
                  <a
                    className="link-arrow"
                    href={whatsappLink(`Olá! Tenho interesse no ${car.brand} ${car.model} ${car.trim}.`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Tenho interesse
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Brands() {
  return (
    <section className="section section--dark" id="marcas">
      <div className="page-shell">
        <SectionHead
          light
          eyebrow="Uma loja · Oito marcas"
          title={['Escolha sua', 'marca chinesa.']}
          text="BYD, GWM, CAOA Chery, Geely, Omoda, Jaecoo, GAC e Leapmotor reunidas em um só lugar, com quem entende de cada uma."
        />
        <div className="brand-grid">
          {BRANDS.map((brand, i) => (
            <a
              key={brand.name}
              className="brand-card"
              href={whatsappLink(`Olá! Quero conhecer os modelos ${brand.name}.`)}
              target="_blank"
              rel="noreferrer"
              data-reveal
              style={{ '--delay': `${(i % 4) * 70}ms` }}
            >
              <span className="mono brand-card__num">{pad(i + 1)}</span>
              <span className="brand-card__name">{brand.name}</span>
              <span className="brand-card__tag">{brand.tagline}</span>
              <span className="mono brand-card__focus">{brand.focus}</span>
              <span className="brand-card__go" aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reasons() {
  return (
    <section className="section section--light">
      <div className="page-shell split">
        <SectionHead
          eyebrow="Por que a Oriente"
          title={['Especialistas.', 'Não generalistas.']}
          text="Enquanto outras lojas vendem de tudo, nós escolhemos um foco: carros chineses. Esse é o nosso trabalho há 5 anos."
        />
        <ol className="reasons">
          {REASONS.map((r, i) => (
            <li key={r.title} data-reveal style={{ '--delay': `${i * 60}ms` }}>
              <span className="mono">{pad(i + 1)}</span>
              <div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Technology() {
  return (
    <section className="section section--dark tech" id="tecnologia">
      <div className="page-shell tech__grid">
        <figure className="tech__media" data-reveal>
          <img
            src="/imagens/haval-h6.jpg"
            alt="Interior do GWM Haval H6, com painel digital, central multimídia e console central"
            width="1800"
            height="1200"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="tech__content">
          <SectionHead
            light
            eyebrow="Tecnologia embarcada"
            title={['Itens que antes eram', 'de carro de luxo.']}
            text="Os carros chineses chegaram com o pacote completo de série. Veja o que você encontra nos modelos do nosso estoque."
          />
          <div className="tech__stage" data-reveal>
            <ul className="tech__list">
              {FEATURES.map((f, i) => (
                <li key={f.item} style={{ '--delay': `${i * 50}ms` }}>
                  <span className="mono">{f.group}</span>
                  <strong>{f.item}</strong>
                </li>
              ))}
            </ul>
            <p className="mono tech__caption">Itens variam conforme marca, modelo e versão</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="section section--light">
      <div className="page-shell">
        <SectionHead
          eyebrow="Como funciona"
          title={['Do test-drive', 'à sua garagem.']}
          text="Escolha, avaliação do usado, financiamento e documentação resolvidos por uma única equipe."
        />
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} data-reveal style={{ '--delay': `${i * 90}ms` }}>
              <span className="mono steps__num">{pad(i + 1)}</span>
              <span className="steps__line" aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section section--dark about" id="sobre">
      <div className="page-shell about__grid">
        <SectionHead
          light
          eyebrow="Sobre a Oriente Motors"
          title={['Cinco anos', 'olhando para o Oriente.']}
          text="Começamos quando poucos acreditavam nos carros chineses. Hoje eles lideram em tecnologia e eletrificação, e a Oriente Motors é a referência de quem quer comprar com segurança."
        />
        <blockquote className="about__quote" data-reveal>
          “Respostas diretas, carros escolhidos a dedo e suporte muito depois da entrega da chave.”
          <cite className="mono">{CONTACT.address}</cite>
        </blockquote>
        <dl className="stats" data-reveal>
          <div>
            <dt>Anos de mercado</dt>
            <dd>5</dd>
          </div>
          <div>
            <dt>Marcas</dt>
            <dd>8</dd>
          </div>
          <div>
            <dt>Foco em carros chineses</dt>
            <dd>100%</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="final" id="contato">
      <div className="final__road" aria-hidden="true">
        <img src="/imagens/byd-song-pro-salvador.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="page-shell final__inner" data-reveal>
        <h2 className="display">
          <span>Seu próximo carro</span>
          <span>começa aqui.</span>
        </h2>
        <p className="section-head__text">Veja o estoque disponível ou conte para a gente exatamente o que você procura.</p>
        <div className="hero-copy__actions">
          <a className="btn btn--accent" href="#estoque">
            Ver estoque
          </a>
          <a className="btn btn--ghost" href={whatsappLink()} target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer__inner">
        <div>
          <Logo />
          <p className="footer__note">Especialistas em carros chineses há 5 anos.</p>
        </div>
        <nav aria-label="Rodapé">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="footer__contact">
          <p>{CONTACT.address}</p>
          <p>{CONTACT.hours}</p>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
      </div>
      <div className="page-shell footer__bottom mono">
        <span>© {YEAR} Oriente Motors</span>
        <span>BYD · GWM · CAOA Chery · Geely · Omoda · Jaecoo · GAC · Leapmotor</span>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <div id="top">
      <Header />
      <main>
        <ScrollHero scenes={HERO_SCENES} video={HERO_VIDEO} />
        <BrandMarquee />
        <Inventory />
        <Brands />
        <Reasons />
        <Technology />
        <Process />
        <About />
        <FinalCta />
      </main>
      <Footer />
      <a className="whats-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
          />
        </svg>
      </a>
    </div>
  )
}
