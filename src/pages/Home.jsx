import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import SubsidiaryCard from '../components/ui/SubsidiaryCard'
import { businesses, leaders } from '../data/businesses'

export default function Home() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-main">
        <section className="bg-light py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-7">
                <p className="text-primary fw-bold">A short introduction</p>
                <h1>Berkshire Hathaway</h1>
                <p>
                  Berkshire Hathaway is a holding company based in Omaha, Nebraska. It owns
                  businesses in insurance, transportation, energy, and other industries.
                </p>
                <Link className="btn btn-primary me-2" to="/businesses">See the businesses</Link>
                <Link className="btn btn-outline-primary" to="/about">About the company</Link>
              </div>
              <div className="col-md-5 mt-4 mt-md-0">
                <img
                  className="img-fluid rounded"
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80"
                  alt="Office buildings in a city"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="container py-4">
          <h2>Quick facts</h2>
          <div className="row g-3">
            <div className="col-md-4">
              <div className="card h-100"><div className="card-body"><h3 className="h5">1839</h3><p className="mb-0">The year Berkshire traces its roots to.</p></div></div>
            </div>
            <div className="col-md-4">
              <div className="card h-100"><div className="card-body"><h3 className="h5">Omaha</h3><p className="mb-0">The company's headquarters are in Nebraska.</p></div></div>
            </div>
            <div className="col-md-4">
              <div className="card h-100"><div className="card-body"><h3 className="h5">Many businesses</h3><p className="mb-0">The company operates in several industries.</p></div></div>
            </div>
          </div>
        </section>

        <section className="container py-4">
          <h2>Some of the businesses</h2>
          <p>Berkshire Hathaway owns companies that sell different products and services.</p>
          <div className="row g-3">
            {businesses.slice(0, 3).map((business) => (
              <div className="col-md-6 col-lg-4" key={business.slug}>
                <SubsidiaryCard business={business} />
              </div>
            ))}
          </div>
          <Link className="btn btn-primary mt-3" to="/businesses">View all businesses</Link>
        </section>

        <section className="container py-4">
          <h2>Leadership</h2>
          <div className="row g-3">
            {leaders.map((leader) => (
              <div className="col-md-4" key={leader.name}>
                <div className="card h-100">
                  <div className="card-body">
                    <h3 className="h5">{leader.name}</h3>
                    <p className="text-primary fw-bold">{leader.role}</p>
                    <p className="mb-0">{leader.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link className="btn btn-primary mt-3" to="/leadership">More about the leaders</Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}
