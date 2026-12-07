import { useState } from 'react'
import {
  FiSun,
  FiMoon,
  FiMenu,
  FiX,
  FiLogOut
} from 'react-icons/fi'

function Navbar({ darkMode, setDarkMode, onReplayIntro }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' }
  ]

  const closeMenu = () => {
    setMenuOpen(false)
  }

  const toggleTheme = () => {
    setDarkMode(!darkMode)
    closeMenu()
  }

  const handleReplayIntro = () => {
    closeMenu()

    if (onReplayIntro) {
      onReplayIntro()
    }
  }

  return (
    <nav className="navbar">

      {/* LOGO */}
      <a
        href="#home"
        className="nav-logo"
        onClick={closeMenu}
      >
        MKI<span>.</span>
      </a>

      {/* NAVIGATION LINKS */}
      <div
        id="navigation-links"
        className={`nav-links ${menuOpen ? 'active' : ''}`}
      >
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={closeMenu}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* NAVIGATION ACTIONS */}
      <div className="nav-actions">

        {/* REPLAY CINEMATIC INTRO */}
        <button
          className="exit-toggle"
          onClick={handleReplayIntro}
          aria-label="Return to cinematic intro"
          title="Replay Intro"
          type="button"
        >
          <FiLogOut />
        </button>

        {/* DARK / LIGHT MODE */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={
            darkMode
              ? 'Switch to light mode'
              : 'Switch to dark mode'
          }
          title={darkMode ? 'Light Mode' : 'Dark Mode'}
          type="button"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>

        {/* MOBILE MENU */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? 'Close navigation' : 'Open navigation'
          }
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