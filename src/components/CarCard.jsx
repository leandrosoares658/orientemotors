import CarGallery from './CarGallery'
import CarSilhouette from './CarSilhouette'
import { whatsappLink } from '../data'

// Card de um carro do estoque. Com `photos`, mostra a galeria; sem, a silhueta.
// `reveal` liga a animação de entrada na rolagem (desligada na página de estoque, onde os filtros trocam os cards).
export default function CarCard({ car, delay = 0, reveal = true }) {
  const name = `${car.brand} ${car.model}`
  return (
    <article
      className="car-card"
      data-reveal={reveal ? '' : undefined}
      style={reveal ? { '--delay': `${delay}ms` } : undefined}
    >
      {car.photos?.length ? (
        <div className="car-card__media car-card__media--photos">
          <CarGallery photos={car.photos} name={name} />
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
        <h3>{name}</h3>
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
            href={whatsappLink(`Olá! Tenho interesse no ${name} ${car.trim}.`)}
            target="_blank"
            rel="noreferrer"
          >
            Tenho interesse
          </a>
        </div>
      </div>
    </article>
  )
}
