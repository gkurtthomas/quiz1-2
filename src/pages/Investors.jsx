import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import PageHeader from '../components/layout/PageHeader'

const investorDocuments = [
  {
    title: 'Annual reports',
    description: 'Read company reports on the official website.',
    href: 'https://www.berkshirehathaway.com/reports.html',
  },
  {
    title: 'Shareholder letters',
    description: 'Read letters to Berkshire Hathaway shareholders.',
    href: 'https://www.berkshirehathaway.com/letters/letters.html',
  },
  {
    title: 'Berkshire Hathaway official website',
    description: 'Find company information and other resources.',
    href: 'https://www.berkshirehathaway.com/',
  },
]

export default function Investors() {
  return (
    <div className="site-shell">
      <Navbar />
      <main className="page-main">
        <PageHeader
          eyebrow="Investors"
          title="Investor information"
          description="This is a student project. For official company information, use the links below."
        />
        <section className="container py-4">
          <ul className="list-group">
            {investorDocuments.map((document) => (
              <li className="list-group-item" key={document.title}>
                <a href={document.href} target="_blank" rel="noreferrer">{document.title}</a>
                <p className="mb-0 mt-1">{document.description}</p>
              </li>
            ))}
          </ul>
          <Link className="btn btn-primary mt-3" to="/businesses">See the businesses</Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}
