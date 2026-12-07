import { useState } from 'react'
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

function App() {
  const [showIntro, setShowIntro] = useState(true)
  return (
    <>
      {/* CINEMATIC INTRO */}
      {showIntro && (
        <Intro onEnter={() => setShowIntro(false)} />
      )}
      {/* MAIN PORTFOLIO */}
      <div className="portfolio">
        <div className="aurora aurora-one"></div>
        <div className="aurora aurora-two"></div>
        <div className="stars"></div>
        <LegacyBadge />
        <Navbar />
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