function About() {
  const facts = [
    { label: 'NICKNAME', value: 'Krisha / Krish' },
    { label: 'BIRTHDAY', value: 'June 01, 2006' },
    { label: 'AGE', value: '20 years old' },
    { label: 'COLLEGE', value: 'Asia Pacific College' }
  ]

  return (
    <section id="about" className="about">
      <div className="section-label">01 — GET TO KNOW ME</div>
      <h2 className="section-title">
        Beyond the <span className="gold-text">Screen.</span>
      </h2>

      <p className="about-subtitle">
        A little glimpse of the person behind the code.
      </p>

      <div className="about-container">

        <div className="about-intro">
          <p className="about-greeting">01 / INTRODUCTION</p>

          <h3>Hi, I'm Krisha!</h3>

          <p className="about-description">
            I'm Mari Krisha Iana Condicion Amoyo,
            a second-year Bachelor of Science in
            Information Technology student at
            Asia Pacific College.
          </p>

          <p className="about-description">
            Originally, I dreamed of pursuing
            Accountancy. However, my journey in
            college introduced me to a different
            world — technology. Now, I'm discovering
            new interests and finding my own path
            in the IT field.
          </p>

          <div className="about-quote">
            "Through endless skies, a quiet soul still flies."
          </div>
        </div>

        <div className="about-info-card">
          <p className="about-card-label">
            02 / PERSONAL DETAILS
          </p>

          {facts.map((fact, index) => (
            <div className="info-item" key={index}>
              <span>{fact.label}</span>
              <p>{fact.value}</p>
            </div>
          ))}
        </div>

      </div>

      <div className="about-journey">
        <p className="about-card-label">
          03 / EDUCATIONAL BACKGROUND
        </p>

        <div className="journey-item">
          <div className="journey-dot"></div>
          <div>
            <span>JUNIOR HIGH SCHOOL</span>
            <h4>Core Science Academy</h4>
            <p>Balayan, Batangas</p>
          </div>
        </div>

        <div className="journey-item">
          <div className="journey-dot"></div>
          <div>
            <span>SENIOR HIGH SCHOOL</span>
            <h2>Science, Technology, Engineering, and Mathematics.</h2>
            <h4>Balayan Senior High School</h4>
            <p>Balayan, Batangas</p>
          </div>
        </div>

        <div className="journey-item">
          <div className="journey-dot" aria-hidden="true"></div>
          <div>
            <span>COLLEGE (Currently pursuing)</span>
            <h2>Bachelor of Science in Information Technology</h2>
            <h4>Asia Pacific College</h4>
            <p>Magallanes, Makati City</p>
          </div>
        </div>
      </div>

    </section>
  )
}

export default About