import {
  useState,
  useCallback,
  lazy,
  Suspense
} from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom'

import { useTheme } from './context/ThemeContext'

import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Footer from './components/Footer'
import LegacyBadge from './components/LegacyBadge'

// LAZY-LOADED COMPONENTS
const Projects = lazy(() => import('./components/Projects'))
const Gallery = lazy(() => import('./components/Gallery'))
const Contact = lazy(() => import('./components/Contact'))

import './App.css'
import './Theme.css'

// LOADING COMPONENT
function LoadingScreen() {
  return (
    <div className="section-label">
      Loading content...
    </div>
  )
}

// HOME PAGE
function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
    </>
  )
}

function AppContent() {
  const [showIntro, setShowIntro] = useState(true)
  const [showPortfolio, setShowPortfolio] = useState(false)

  const { darkMode } = useTheme()

  // ENTER PORTFOLIO
  const enterPortfolio = useCallback(() => {
    setShowIntro(false)
    setShowPortfolio(true)
  }, [])

  // REPLAY CINEMATIC INTRO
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
        <Navbar onReplayIntro={replayIntro} />

        {/* ROUTED PAGES */}
        <main>
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route
                path="/"
                element={<HomePage />}
              />

              <Route
                path="/gallery"
                element={<Gallery />}
              />

              <Route
                path="/contact"
                element={<Contact />}
              />

              <Route
                path="*"
                element={<Navigate to="/" replace />}
              />
            </Routes>
          </Suspense>
        </main>

        {/* FOOTER */}
        <Footer />

      </div>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App