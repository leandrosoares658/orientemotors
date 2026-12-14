import { useState } from 'react'
import './App.css'
import ScrollHero from './components/ScrollHero'
import CarCard from './components/CarCard'
import { Footer, Header, SectionHead, WhatsFloat } from './components/Layout'
import { pad, usePendingSection, useReveal } from './lib'
import { BRANDS, CONTACT, DIFFERENTIALS, FEATURES, HERO_SCENES, HERO_VIDEO, INVENTORY, INVENTORY_PAGE, STEPS, whatsappLink } from './data'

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
          plain
          eyebrow="Estoque"
          title={['Novidades que', 'acabaram de chegar.']}
          text="Veículos disponíveis agora na Oriente Motors, com versão, motorização e equipamentos informados de forma clara."
        >
          <a className="btn btn--accent btn--arrow" href={INVENTORY_PAGE}>
            Ver estoque completo
            <svg className="btn__arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
            </svg>
          </a>
        </SectionHead>

        <div className="inventory-grid">
          {INVENTORY.map((car, i) => (
            <CarCard key={`${car.brand}-${car.model}`} car={car} delay={(i % 3) * 90} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Diferenciais da loja + chamada para o inventário completo.
function Brands() {
  return (
    <section className="section section--dark stock-cta" id="marcas">
      <div className="stock-cta__backdrop" aria-hidden="true">
        <img src="/imagens/fabrica-robos.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <div className="page-shell">
        <SectionHead
          light
          split
          eyebrow="Inventário"
          title={['Expertise em marcas chinesas.']}
          sideTitle="Direto da China"
          text="Da BYD à GWM, CAOA Chery, Geely, Omoda, Jaecoo, GAC e Leapmotor, a Oriente Motors dá acesso aos modelos mais atuais, com preço competitivo e suporte especializado."
        >
          <div className="stock-cta__actions">
            <a className="link-arrow" href={INVENTORY_PAGE} target="_blank" rel="noreferrer">Explore todas as marcas</a>
          </div>
          
        </SectionHead>

        <ul className="perks">
          {DIFFERENTIALS.map((item, i) => (
            <li key={item.title} className="perk" data-reveal style={{ '--delay': `${i * 70}ms` }}>
              <span className="mono perk__num">{pad(i + 1)}</span>
              <h3 className="perk__title">{item.title}</h3>
              <p className="perk__text">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const PILLARS = ['Acesso exclusivo a veículos atuais', 'Personalização', 'Suporte especializado']

// Logo de marca num quadro claro; sem arquivo de logo, mostra o nome.
function BrandTile({ brand, delay }) {
  const [failed, setFailed] = useState(false)
  const hasLogo = brand.logos?.length && !failed
  return (
    <li className="brand-tile" data-reveal style={{ '--delay': `${delay}ms`, '--size': brand.size ?? 1 }}>
      <span className="brand-tile__logo">
        {hasLogo ? (
          brand.logos.map((src, i) => <img key={src} src={src} alt={i === 0 ? brand.name : ''} onError={() => setFailed(true)} />)
        ) : (
          <span className="brand-tile__wordmark">{brand.name}</span>
        )}
      </span>
      <span className="brand-tile__name">{brand.name}</span>
      <span className="mono brand-tile__focus">{brand.focus}</span>
    </li>
  )
}

// Expertise em marcas chinesas: texto e BYD em destaque à esquerda, as 8 marcas à direita.
function Reasons() {
  const byd = BRANDS.find((b) => b.name === 'BYD')
  return (
    <section className="section section--light expertise" id="marcas-chinesas">
      <div className="page-shell expertise__grid">
        <div className="expertise__intro">
          <SectionHead
            title={['Da China', 'para a nossa loja.']}
            text="Da BYD à Leapmotor, conhecemos cada marca a fundo. A Oriente Motors tem acesso exclusivo a veículos atuais, personalização e suporte especializado para as 8 montadoras chinesas com que trabalhamos."
          />
          <ul className="expertise__pillars" data-reveal>
            {PILLARS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {byd && (
            <div className="expertise__feature" data-reveal>
              <img src={byd.logos[0]} alt="BYD" />
              <div>
                <p className="mono expertise__feature-label">Marca em destaque</p>
                <p>A maior fabricante de carros eletrificados do mundo. No nosso estoque: BYD Dolphin Mini e BYD King.</p>
              </div>
            </div>
          )}
        </div>

        <ul className="brand-tiles" aria-label="Marcas com que trabalhamos">
          {BRANDS.map((brand, i) => (
            <BrandTile key={brand.name} brand={brand} delay={(i % 2) * 80 + Math.floor(i / 2) * 60} />
          ))}
        </ul>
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
          <a className="link-arrow tech__link" href={INVENTORY_PAGE}>
            Ver especificações completas
          </a>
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
          <a className="btn btn--accent" href={INVENTORY_PAGE}>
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

export default function App() {
  useReveal()
  usePendingSection()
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
      <WhatsFloat />
    </div>
  )
}
