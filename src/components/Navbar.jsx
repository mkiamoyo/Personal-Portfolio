import { useState, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import {
  FiSun,
  FiMoon,
  FiMenu,
  FiX,
  FiLogOut
} from 'react-icons/fi'

import { useTheme } from '../context/ThemeContext'

function Navbar({ onReplayIntro }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const { darkMode, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  const links = [
    { name: 'Home', path: '/', id: 'home' },
    { name: 'About', path: '/', id: 'about' },
    { name: 'Skills', path: '/', id: 'skills' },
    { name: 'Projects', path: '/', id: 'projects' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ]

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
  }, [])

  const handleThemeToggle = useCallback(() => {
    toggleTheme()
    closeMenu()
  }, [toggleTheme, closeMenu])

  const handleReplayIntro = useCallback(() => {
    closeMenu()

    if (location.pathname !== '/') {
      navigate('/')
    }

    onReplayIntro?.()
  }, [closeMenu, location.pathname, navigate, onReplayIntro])

  const handleMenuToggle = useCallback(() => {
    setMenuOpen(previous => !previous)
  }, [])

  const handleSectionNavigation = useCallback((id) => {
    closeMenu()

    if (location.pathname !== '/') {
      navigate('/')

      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: 'smooth'
        })
      }, 100)
    }
  }, [closeMenu, location.pathname, navigate])

  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link
        to="/"
        className="nav-logo"
        onClick={closeMenu}
      >
        <span>MKI</span>
        <span className="nav-logo-gold">A</span>
      </Link>

      {/* NAVIGATION LINKS */}
      <div
        id="navigation-links"
        className={`nav-links ${menuOpen ? 'active' : ''}`}
      >
        {links.map(link => (
          link.path === '/' && link.id !== 'home' ? (
            <a
              key={link.id}
              href={`/#${link.id}`}
              onClick={() => handleSectionNavigation(link.id)}
            >
              {link.name}
            </a>
          ) : (
            <Link
              key={link.id}
              to={link.path}
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          )
        ))}
      </div>

      {/* NAVIGATION ACTIONS */}
      <div className="nav-actions">

        <button
          className="theme-toggle"
          onClick={handleThemeToggle}
          aria-label={
            darkMode ? 'Switch to light mode' : 'Switch to dark mode'
          }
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