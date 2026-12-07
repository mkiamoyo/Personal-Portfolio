import { useState } from 'react'

function Navbar() {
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

  return (
    <nav className="navbar">

      {/* LOGO */}
      <a
        href="#home"
        className="nav-logo"
        onClick={closeMenu}
      >
        MK<span>.</span>
      </a>

      {/* MOBILE MENU BUTTON */}
      <button
        className={`menu-toggle ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
        aria-controls="navigation-links"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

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

    </nav>
  )
}

export default Navbar