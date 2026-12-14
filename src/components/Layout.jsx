import { useEffect, useState } from 'react'
import { CONTACT, INVENTORY_PAGE, NAV, whatsappLink } from '../data'
import { goToSection } from '../lib'

const YEAR = new Date().getFullYear()

export function Logo() {
  return (
    <a className="logo" href="/" aria-label="Oriente Motors, início">
      <span className="logo__mark" aria-hidden="true" />
      <span className="logo__text">
        Oriente <em>Motors</em>
      </span>
    </a>
  )
}

function NavLink({ item, onNavigate }) {
  if (item.href) {
    return (
      <a href={item.href} onClick={onNavigate}>
        {item.label}
      </a>
    )
  }
  return (
    <a
      href="/"
      onClick={(e) => {
        e.preventDefault()
        onNavigate?.()
        goToSection(item.section)
      }}
    >
      {item.label}
    </a>
  )
}

export function Header() {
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
            <NavLink key={item.label} item={item} onNavigate={() => setOpen(false)} />
          ))}
        </nav>
        <a className="btn btn--accent btn--sm header__cta" href={INVENTORY_PAGE}>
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
// `sideTitle`: título pequeno no topo do quadro da direita. `plain`: lado direito sem quadro.
export function SectionHead({ eyebrow, title, text, light, split, plain, sideTitle, as: Heading = 'h2', children }) {
  const heading = (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <Heading className="display">
        {title.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </Heading>
    </>
  )
  const side = (
    <>
      {sideTitle && (
        <span className="section-head__side-title">
          <i aria-hidden="true" /> {sideTitle}
        </span>
      )}
      {text && <p className="section-head__text">{text}</p>}
      {children}
    </>
  )
  const classes = `section-head${light ? ' section-head--light' : ''}${split ? ' section-head--split' : ''}${plain ? ' section-head--plain' : ''}`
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

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer__inner">
        <div>
          <Logo />
          <p className="footer__note">Especialistas em carros chineses há 5 anos.</p>
        </div>
        <nav aria-label="Rodapé">
          {NAV.map((item) => (
            <NavLink key={item.label} item={item} />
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

export function WhatsFloat() {
  return (
    <a className="whats-float" href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
        />
      </svg>
    </a>
  )
}
