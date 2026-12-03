import { useState } from 'react'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-main">
        <PageHeader
          eyebrow="Contact"
          title="Contact information"
          description="Berkshire Hathaway is headquartered in Omaha, Nebraska."
        />
        <section className="container py-4">
          <div className="row g-4">
            <div className="col-md-7">
              <h2 className="h4">Send a message</h2>
              <p>This sample form does not send your information anywhere.</p>
              <form className="card card-body" onSubmit={handleSubmit}>
                <label className="form-label" htmlFor="contact-name">Name</label>
                <input className="form-control mb-3" id="contact-name" name="name" required />
                <label className="form-label" htmlFor="contact-email">Email</label>
                <input className="form-control mb-3" id="contact-email" name="email" type="email" required />
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea className="form-control mb-3" id="contact-message" name="message" rows="4" required />
                <button className="btn btn-primary align-self-start" type="submit">Submit</button>
                {sent && <p className="alert alert-success mt-3 mb-0" role="status">Thanks! This was only a demo form.</p>}
              </form>
            </div>
            <div className="col-md-5">
              <h2 className="h4">Head office</h2>
              <p>
                Berkshire Hathaway Inc.<br />
                3555 Farnam Street<br />
                Omaha, Nebraska 68131
              </p>
              <a href="https://www.berkshirehathaway.com/" target="_blank" rel="noreferrer">
                Visit the official website
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
