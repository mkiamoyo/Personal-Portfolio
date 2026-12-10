import { useState, useCallback } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { FiSun, FiMoon, FiMenu, FiX, FiLogOut } from 'react-icons/fi'

import { useTheme } from '../context/ThemeContext'

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' }
]

const Navbar = ({ onReplayIntro }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const { darkMode, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const handleThemeToggle = useCallback(() => {
    toggleTheme()
    closeMenu()
  }, [toggleTheme, closeMenu])

  const handleReplayIntro = useCallback(() => {
    closeMenu()
    if (location.pathname !== '/') navigate('/')
    onReplayIntro?.()
  }, [closeMenu, location.pathname, navigate, onReplayIntro])

  const handleMenuToggle = useCallback(() => setMenuOpen((previous) => !previous), [])

  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link to="/" className="nav-logo" onClick={closeMenu}>
        <span>MKI</span>
        <span className="nav-logo-gold">A</span>
      </Link>

      <div id="navigation-links" className={`nav-links ${menuOpen ? 'active' : ''}`}>
        {NAV_LINKS.map(({ name, path }) => (
          <NavLink key={path} to={path} end={path === '/'} onClick={closeMenu}>
            {name}
          </NavLink>
        ))}
      </div>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          onClick={handleThemeToggle}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
          type="button"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>

        <button
          className="exit-toggle"
          onClick={handleReplayIntro}
          aria-label="Replay cinematic intro"
          title="Replay Intro"
          type="button"
        >
          <FiLogOut />
        </button>

        <button
          className="menu-toggle"
          onClick={handleMenuToggle}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
          type="button"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </nav>
  )
}

export default Navbar