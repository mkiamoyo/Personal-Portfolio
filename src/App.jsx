import { useState, useCallback } from 'react'
import { useTheme } from './context/ThemeContext'

import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LegacyBadge from './components/LegacyBadge'

import './App.css'
import './Theme.css'

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [showPortfolio, setShowPortfolio] = useState(false)

  const { darkMode, toggleTheme } = useTheme()

  const enterPortfolio = useCallback(() => {
    setShowIntro(false)
    setShowPortfolio(true)
  }, [])

  const replayIntro = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

    setShowIntro(true)
    setShowPortfolio(false)
  }, [])

  return (
    <>
      {showIntro && (
        <Intro onEnter={enterPortfolio} />
      )}

      <div
        className={`portfolio ${
          darkMode ? 'dark-mode' : 'light-mode'
        } ${
          showPortfolio
            ? 'portfolio-visible'
            : 'portfolio-hidden'
        }`}
      >
        <div className="aurora aurora-one"></div>
        <div className="aurora aurora-two"></div>
        <div className="stars"></div>

        <LegacyBadge />

        <Navbar
          darkMode={darkMode}
          setDarkMode={toggleTheme}
          onReplayIntro={replayIntro}
        />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Gallery />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App