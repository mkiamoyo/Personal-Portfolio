import { useEffect, useState } from 'react'

function Intro({ onEnter }) {
  const [phase, setPhase] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1800),
      setTimeout(() => setPhase(3), 3000),
    ]

    let current = 0

    const loading = setInterval(() => {
      current += 2
      setProgress(Math.min(current, 100))

      if (current >= 100) {
        clearInterval(loading)
      }
    }, 35)

    return () => {
      timers.forEach(clearTimeout)
      clearInterval(loading)
    }
  }, [])

  const handleEnter = () => {
    if (exiting) return

    setExiting(true)

    setTimeout(() => {
      onEnter()
    }, 1000)
  }

  return (
    <div className={`intro-screen ${exiting ? 'intro-exit' : ''}`}>

      {/* Cinematic Background */}
      <div className="intro-stars" />
      <div className="intro-aurora intro-aurora-one" />
      <div className="intro-aurora intro-aurora-two" />

      {/* Floating Particles */}
      <div className="intro-particles">
        {Array.from({ length: 25 }).map((_, index) => (
          <span
            key={index}
            style={{
              '--i': index,
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index % 7) * 0.8}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className={`intro-content ${phase >= 1 ? 'revealed' : ''}`}>

        <p className="intro-eyebrow">
          A PERSONAL PORTFOLIO
        </p>

        {/* Animated Logo */}
        <div className={`intro-logo ${phase >= 1 ? 'logo-revealed' : ''}`}>
          <span>MKI</span>
          <span className="intro-logo-gold">A</span>
        </div>

        {/* Gold Divider */}
        <div className="intro-line" />

        {/* Name Reveal */}
        <div className={`intro-title-reveal ${phase >= 2 ? 'title-visible' : ''}`}>
          <h1>
            Mari Krisha Iana
            <br />
            <span>Amoyo</span>
          </h1>
        </div>

        {/* Short Description */}
        <p className={`intro-description ${phase >= 2 ? 'description-visible' : ''}`}>
          Creativity. Passion. Purpose.
        </p>

        {/* Loading Animation */}
        <div className={`intro-loading ${phase >= 2 ? 'loading-visible' : ''}`}>
          <div className="intro-loading-track">
            <div
              className="intro-loading-progress"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span>{progress}%</span>
        </div>

        {/* Enter Button */}
        <div className={`intro-actions ${phase >= 3 && progress >= 100 ? 'actions-visible' : ''}`}>
          <button
            className="intro-enter"
            onClick={handleEnter}
            disabled={exiting || progress < 100}
          >
            <span>EXPLORE MY PORTFOLIO</span>
            <span className="intro-arrow">↗</span>
          </button>
        </div>

      </div>

      {/* Footer */}
      <div className="intro-footer">
        <span>PORTFOLIO © 2026</span>
        <span>DESIGNED BY MKIA</span>
      </div>

    </div>
  )
}

export default Intro