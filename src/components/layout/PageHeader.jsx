export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display-heading">{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  )
}