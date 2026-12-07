import { useState, useEffect } from 'react'

import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LegacyBadge from './components/LegacyBadge'

import './App.css'
import './Theme.css'

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    )
  }, [darkMode])

  const replayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setShowIntro(true)
  }

  return (
    <>
      {showIntro && (
        <Intro
          onEnter={() => setShowIntro(false)}
        />
      )}

      <div
        className={`portfolio ${darkMode ? 'dark-mode' : 'light-mode'} ${
          showIntro ? 'portfolio-hidden' : 'portfolio-visible'
        }`}
      >
        <div className="aurora aurora-one"></div>
        <div className="aurora aurora-two"></div>
        <div className="stars"></div>

        <LegacyBadge />

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onReplayIntro={replayIntro}
        />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App