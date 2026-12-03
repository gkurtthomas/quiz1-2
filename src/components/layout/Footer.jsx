import { Link } from 'react-router-dom'

const footerLinks = [
  { to: '/about', label: 'Our company' },
  { to: '/businesses', label: 'Our businesses' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/investors', label: 'Investor resources' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="mb-2"><strong>Berkshire Hathaway</strong> · Omaha, Nebraska</p>
        <nav className="footer-links d-flex flex-wrap gap-3" aria-label="Footer navigation">
          {footerLinks.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          <a href="https://www.berkshirehathaway.com/" target="_blank" rel="noreferrer">
            Official website
          </a>
        </nav>
        <p className="footer-bottom mb-0 mt-3">
          © {new Date().getFullYear()} · Student redesign project, not an official website.
        </p>
      </div>
    </footer>
  )
}