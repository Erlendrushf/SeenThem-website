import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    if (window.matchMedia('(max-width: 768px)').matches) {
      menuButtonRef.current?.focus()
    }
  }

  const handleMenuKeyDown = (event) => {
    if (event.key === 'Escape' && isMobileMenuOpen) {
      closeMobileMenu()
    }
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="nav" aria-label="Main navigation" onKeyDown={handleMenuKeyDown}>
          <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
            <span className="gradient-text">SeenThem</span>
          </Link>

          <button
            ref={menuButtonRef}
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="primary-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul
            id="primary-navigation"
            className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}
          >
            <li>
              <Link to="/#home" onClick={closeMobileMenu}>Home</Link>
            </li>
            <li>
              <Link to="/#features" onClick={closeMobileMenu}>Features</Link>
            </li>
            <li>
              <Link to="/#about" onClick={closeMobileMenu}>About</Link>
            </li>
            <li>
              <Link to="/#contact" onClick={closeMobileMenu}>Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
