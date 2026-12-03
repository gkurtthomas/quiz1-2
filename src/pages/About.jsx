import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'
import { milestones } from '../data/businesses'

export default function About() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-main">
        <PageHeader
          eyebrow="About"
          title="About Berkshire Hathaway"
          description="Berkshire Hathaway is a holding company based in Omaha, Nebraska. It owns businesses and also invests in other companies."
        />
        <section className="container py-4">
          <h2>Company history</h2>
          <p>
            The company traces its history to a textile business started in 1839. Warren Buffett
            took control in 1965. Over time, Berkshire Hathaway became a holding company with
            businesses in several industries.
          </p>
          <ul className="list-group mt-4">
            {milestones.map((item) => (
              <li className="list-group-item" key={item.year}>
                <strong className="text-primary">{item.year} — {item.title}</strong>
                <p className="mb-0 mt-2">{item.description}</p>
              </li>
            ))}
          </ul>
          <h2 className="mt-4">How the company works</h2>
          <p>
            The companies in the group have their own managers and employees. Berkshire Hathaway
            provides long-term ownership and support.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
