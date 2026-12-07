import { useState, useEffect } from 'react'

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
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    )
  }, [darkMode])

  // ENTER PORTFOLIO
  const enterPortfolio = () => {
    setShowIntro(false)
    setShowPortfolio(true)
  }

  // REPLAY CINEMATIC INTRO
  const replayIntro = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

    setShowIntro(true)
    setShowPortfolio(false)
  }

  return (
    <>
      {/* CINEMATIC INTRO */}
      {showIntro && (
        <Intro onEnter={enterPortfolio} />
      )}

      {/* MAIN PORTFOLIO */}
      <div
        className={`portfolio ${
          darkMode ? 'dark-mode' : 'light-mode'
        } ${
          showPortfolio
            ? 'portfolio-visible'
            : 'portfolio-hidden'
        }`}
      >

        {/* BACKGROUND EFFECTS */}
        <div className="aurora aurora-one"></div>
        <div className="aurora aurora-two"></div>
        <div className="stars"></div>

        {/* LEGACY BADGE */}
        <LegacyBadge />

        {/* NAVBAR */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onReplayIntro={replayIntro}
        />

        {/* PORTFOLIO SECTIONS */}
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Gallery />
          <Contact />
        </main>

        {/* FOOTER */}
        <Footer />

      </div>
    </>
  )
}

export default App