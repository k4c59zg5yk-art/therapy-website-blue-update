import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/maddy-monti-logo.png'
import './Header.css'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Specialties/Who I Work With', to: '/specialties' },
  { label: 'Approaches & Insurance Information', to: '/approaches-insurance' },
  { label: 'FAQs', to: '/faqs' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="header-inner container">
        <NavLink to="/" className="logo-link" aria-label="Maddy Monti Therapy, home">
          <img src={logo} alt="Maddy Monti Therapy" className="logo-img" />
        </NavLink>

        <nav className="primary-nav" aria-label="Primary">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
                  end={item.to === '/'}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <NavLink to="/contact" className="btn btn-primary header-cta">
            Contact
          </NavLink>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={'mobile-nav' + (menuOpen ? ' open' : '')}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => 'mobile-nav-link' + (isActive ? ' active' : '')}
                  end={item.to === '/'}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/contact" className="btn btn-primary mobile-cta" tabIndex={menuOpen ? 0 : -1}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
