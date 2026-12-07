function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-eyebrow">
          ✦ ASIA PACIFIC COLLEGE · MAKATI CITY
        </p>

        <p className="hero-intro">Hello, I'm</p>

        <h1>
          Mari Krisha Iana
          <span className="hero-name"> Amoyo.</span>
        </h1>

        <h2>
          IT Student <span>|</span> Creative Thinker
        </h2>

        <p className="hero-description">
          Exploring the world of technology, one idea at a time.
          Creating, learning, and turning imagination into something
          meaningful.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            Explore My Work ↗
          </a>

          <a href="#about" className="btn-outline">
            Get to Know Me
          </a>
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