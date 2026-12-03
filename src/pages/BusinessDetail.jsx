import { Link, useParams } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import { businesses } from '../data/businesses'

export default function BusinessDetail() {
  const { slug } = useParams()
  const business = businesses.find((item) => item.slug === slug)

  if (!business) {
    return (
      <div className="site-shell">
        <Navbar />
        <main className="container py-5">
          <h1>Business not found</h1>
          <Link to="/businesses">Back to the businesses page</Link>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-main">
        <PageHeader eyebrow={business.category} title={business.name} description={business.summary} />
        <section className="container py-4">
          <div className="row g-4">
            <div className="col-md-7">
              <img className="img-fluid rounded" src={business.image} alt={business.imageAlt} />
              <h2 className="h4 mt-3">About this company</h2>
              <p>{business.description}</p>
            </div>
            <div className="col-md-5">
              <h2 className="h4">Quick facts</h2>
              <p><strong>Industry:</strong> {business.category}</p>
              <p><strong>History:</strong> {business.companyHistory}</p>
              <p><strong>Main focus:</strong> {business.focus}</p>
              <Link to="/businesses">Back to all businesses</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
