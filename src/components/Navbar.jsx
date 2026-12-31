import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolioData.js'
import useActiveSection from '../hooks/useActiveSection.js'
import ArrowIcon from './ArrowIcon.jsx'
import './Navbar.css'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const activeId = useActiveSection(navLinks)

  // Let keyboard users close the mobile menu with Escape
  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <a className="navbar__logo" href="#top" onClick={closeMenu}>
          {profile.firstName}
        </a>

        <nav
          id="main-menu"
          className={isMenuOpen ? 'navbar__links navbar__links--open' : 'navbar__links'}
          aria-label="Main"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={
                link.id === activeId ? 'navbar__link navbar__link--active' : 'navbar__link'
              }
              aria-current={link.id === activeId ? 'location' : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="button button--primary navbar__cta" href="#contact" onClick={closeMenu}>
          Say hello <ArrowIcon />
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}

export default Navbar
