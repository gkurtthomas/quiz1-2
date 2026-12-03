import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import { leaders } from '../data/businesses'

export default function Leadership() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-main">
        <PageHeader
          eyebrow="Leadership"
          title="Company leadership"
          description="A few people who lead Berkshire Hathaway and its main business groups."
        />
        <section className="container py-4">
          <p>
            Berkshire Hathaway has a small corporate office. The companies it owns also have their
            own managers and teams.
          </p>
          <div className="row g-3">
            {leaders.map((leader) => (
              <div className="col-md-4" key={leader.name}>
                <div className="card h-100">
                  <div className="card-body">
                    <h2 className="h5">{leader.name}</h2>
                    <p className="text-primary fw-bold">{leader.role}</p>
                    <p className="mb-0">{leader.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
