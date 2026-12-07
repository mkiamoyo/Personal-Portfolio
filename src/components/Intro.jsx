import { useEffect, useState } from 'react'

function Intro({ onEnter }) {
  const [revealed, setRevealed] = useState(false)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const handleEnter = () => {
    setExiting(true)

    setTimeout(() => {
      onEnter()
    }, 1000)
  }

  return (
    <div className={`intro-screen ${exiting ? 'intro-exit' : ''}`}>

      {/* Background effects */}
      <div className="intro-stars"></div>
      <div className="intro-aurora intro-aurora-one"></div>
      <div className="intro-aurora intro-aurora-two"></div>

      {/* Floating particles */}
      <div className="intro-particles">
        {Array.from({ length: 20 }).map((_, index) => (
          <span key={index} style={{
            '--i': index,
            left: `${(index * 37) % 100}%`,
            animationDelay: `${(index % 7) * 0.8}s`
          }}></span>
        ))}
      </div>

      {/* Main content */}
      <div className={`intro-content ${revealed ? 'revealed' : ''}`}>

        <p className="intro-eyebrow">A PERSONAL UNIVERSE</p>

        <div className="intro-logo">
          <span>MKI</span>
          <span className="intro-logo-gold">IA</span>
        </div>

        <div className="intro-line"></div>

        <h1>
          Mari Krisha Iana
          <br />
          <span>Amoyo</span>
        </h1>

        <p className="intro-description">
          A little universe of creativity,
          <br />
          curiosity, and code.
        </p>

        <button
          className="intro-enter"
          onClick={handleEnter}
        >
          <span>ENTER MY WORLD</span>
          <span className="intro-arrow">↗</span>
        </button>

        <button
          className="intro-skip"
          onClick={handleEnter}
        >
          SKIP INTRO
        </button>

      </div>

      <div className="intro-footer">
        <span>PORTFOLIO © 2026</span>
        <span>DESIGNED BY MKIA</span>
      </div>

    </div>
  )
}

export default Intro