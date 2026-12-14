import { useMemo, useState } from 'react'
import './App.css'
import CarCard from './components/CarCard'
import { Footer, Header, SectionHead, WhatsFloat } from './components/Layout'
import { INVENTORY, whatsappLink } from './data'
import { pad, useReveal } from './lib'

const ALL = 'Todos'
const unique = (list) => [ALL, ...new Set(list)]

// Página com todos os carros da loja, com filtro por marca e por carroceria.
export default function EstoquePage() {
  useReveal()
  const [brand, setBrand] = useState(ALL)
  const [body, setBody] = useState(ALL)

  const brands = useMemo(() => unique(INVENTORY.map((car) => car.brand)), [])
  const bodies = useMemo(() => unique(INVENTORY.map((car) => car.body)), [])
  const cars = INVENTORY.filter((car) => (brand === ALL || car.brand === brand) && (body === ALL || car.body === body))

  return (
    <div id="top">
      <Header />
      <main>
        <section className="section section--dark stock-intro">
          <div className="page-shell">
            <SectionHead
              light
              split
              as="h1"
              eyebrow="Inventário"
              title={['Todos os carros', 'da Oriente Motors.']}
              text="Carros 0 km das principais marcas chinesas, com fotos, versão e ficha técnica. O preço é sob consulta: chame no WhatsApp e receba uma proposta."
            >
              <span className="mono stock-cta__count">{pad(INVENTORY.length)} carros disponíveis</span>
            </SectionHead>
          </div>
        </section>

        <section className="section section--light stock-list">
          <div className="page-shell">
            <div className="stock-filters" role="group" aria-label="Filtrar carros">
              <FilterRow label="Marca" options={brands} value={brand} onChange={setBrand} />
              <FilterRow label="Carroceria" options={bodies} value={body} onChange={setBody} />
            </div>

            <p className="mono stock-list__result" aria-live="polite">
              {cars.length === 1 ? '1 carro encontrado' : `${cars.length} carros encontrados`}
            </p>

            {cars.length > 0 ? (
              <div className="inventory-grid">
                {cars.map((car) => (
                  <CarCard key={`${car.brand}-${car.model}`} car={car} reveal={false} />
                ))}
              </div>
            ) : (
              <p className="stock-list__empty">Nenhum carro com esses filtros no momento.</p>
            )}

            <div className="stock-list__help">
              <p>Não encontrou o que procura? Trazemos o carro chinês que você quer.</p>
              <a className="btn btn--accent" href={whatsappLink('Olá! Procuro um carro que não vi no estoque.')} target="_blank" rel="noreferrer">
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsFloat />
    </div>
  )
}

function FilterRow({ label, options, value, onChange }) {
  return (
    <div className="stock-filters__row">
      <span className="mono stock-filters__label">{label}</span>
      <div className="stock-filters__chips">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`chip${option === value ? ' is-active' : ''}`}
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}
