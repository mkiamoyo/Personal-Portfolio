import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-eyebrow">
          ASIA PACIFIC COLLEGE · MAKATI CITY
        </p>

        <p className="hero-intro">Hello, I am</p>

        <h1>
          Mari Krisha Iana
          <span className="hero-name"> Amoyo.</span>
        </h1>

        <h2>
          Aspiring IT Professional <span>|</span> Curious Learner
        </h2>

        <p className="hero-description">
          Learning, creating, and exploring new possibilities through technology.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn-primary">
            Explore My Work ↗
          </Link>

          <Link to="/about" className="btn-outline">
            Get to Know Me
          </Link>
        </div>

        <div className="hero-location">
          <span className="status-dot"></span>
          2nd Year Information Technology Student
        </div>
      </div>

      <div className="hero-decoration">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="hero-symbol">✦</div>
      </div>

      <div className="scroll-indicator">
        SCROLL TO EXPLORE <span>↓</span>
      </div>
    </section>
  )
}

export default Hero