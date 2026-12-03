import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navigation = [
  { to: '/about', label: 'About' },
  { to: '/businesses', label: 'Businesses' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/investors', label: 'Investors' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container">
        <div className="nav-wrap d-flex align-items-center justify-content-between">
          <Link className="brand-lockup" to="/" aria-label="Berkshire Hathaway home" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">BH</span>
            <span className="brand-name">Berkshire Hathaway</span>
          </Link>

          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

          <div className={`nav-menu ${menuOpen ? 'is-open' : ''}`} id="primary-navigation">
            <nav className="site-nav" aria-label="Main navigation">
              {navigation.map((item) => (
                <NavLink key={item.to} to={item.to} onClick={closeMenu}>
                  {item.label}
                </NavLink>
              ))}
              <NavLink className="nav-contact" to="/contact" onClick={closeMenu}>
                Contact
              </NavLink>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}