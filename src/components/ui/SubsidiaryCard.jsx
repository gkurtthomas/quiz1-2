import { Link } from 'react-router-dom'

export default function SubsidiaryCard({ business }) {
  return (
    <article className="card h-100">
      <Link to={`/businesses/${business.slug}`} aria-label={`Learn about ${business.name}`}>
        <img
          className="card-img-top business-image"
          src={business.image}
          alt={business.imageAlt}
          loading="lazy"
        />
      </Link>
      <div className="card-body d-flex flex-column">
        <p className="business-category mb-1">{business.category}</p>
        <h3 className="card-title h5">{business.name}</h3>
        <p className="card-text">{business.summary}</p>
        <Link className="mt-auto" to={`/businesses/${business.slug}`}>
          More about {business.name}
        </Link>
      </div>
    </article>
  )
}