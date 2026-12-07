function About() {
  const facts = [
    { label: 'NICKNAME', value: 'Krisha / Krish' },
    { label: 'BIRTHDAY', value: 'June 01, 2006' },
    { label: 'AGE', value: '20 years old' },
    { label: 'COLLEGE', value: 'Asia Pacific College' }
  ]

  const education = [
    {
      period: '2025 – PRESENT',
      level: 'COLLEGE',
      school: 'Asia Pacific College',
      location: 'Magallanes, Makati City',
      details: [
        'Bachelor of Science in Information Technology (BSIT)',
        'Consistent Honor Student'
      ]
    },
    {
      period: '2023 – 2025',
      level: 'SENIOR HIGH SCHOOL',
      school: 'Balayan Senior High School',
      location: 'Balayan, Batangas',
      details: [
        'Science, Technology, Engineering, and Mathematics (STEM) Strand',
        'Consistent Honor Student'
      ]
    },
    {
      period: '2019 – 2023',
      level: 'JUNIOR HIGH SCHOOL',
      school: 'Core Science Academy',
      location: 'Balayan, Batangas',
      details: [
        'Consistent Honor Student'
      ]
    }
  ]

  const leadership = [
    {
      period: 'OCTOBER 2026 – PRESENT',
      organization: 'Junior Philippine Computer Society – APC',
      position: 'Vice President Internal'
    },
    {
      period: 'JULY – OCTOBER 2026',
      organization: 'Junior Philippine Computer Society – APC',
      position: 'Secretariat Director'
    },
    {
      period: '2025 – 2026',
      organization: 'Junior Philippine Computer Society – APC',
      position: 'Operations Officer'
    },
    {
      period: '2023',
      organization: 'Core Science Academy',
      position: 'Alumni President – Batch 2023'
    },
    {
      period: '2020 – 2023',
      organization: 'Class Organization',
      position: 'Class President'
    },
    {
      period: '2019 – 2020',
      organization: 'Class Organization',
      position: 'Class Secretary'
    }
  ]

  return (
    <section id="about" className="about">

      <div className="section-label">
        01 — GET TO KNOW ME
      </div>

      <h2 className="section-title">
        Beyond the <span className="gold-text">Screen.</span>
      </h2>

      <p className="about-subtitle">
        A little glimpse of the person behind the code.
      </p>

      <div className="about-container">

        {/* INTRODUCTION */}
        <div className="about-intro">
          <p className="about-greeting">
            01 / INTRODUCTION
          </p>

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

        {/* PERSONAL DETAILS */}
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

      {/* EDUCATIONAL BACKGROUND */}
      <div className="about-journey">

        <p className="about-card-label">
          03 / EDUCATIONAL BACKGROUND
        </p>

        {education.map((item, index) => (
          <div className="journey-item" key={index}>

            <div className="journey-dot"></div>

            <div>
              <span>
                {item.period} · {item.level}
              </span>

              <h4>{item.school}</h4>

              <p>{item.location}</p>

              {item.details.map((detail, i) => (
                <p key={i}>• {detail}</p>
              ))}
            </div>

          </div>
        ))}

      </div>

      {/* LEADERSHIP EXPERIENCE */}
      <div className="about-journey">

        <p className="about-card-label">
          04 / LEADERSHIP & ORGANIZATIONAL EXPERIENCE
        </p>

        {leadership.map((item, index) => (
          <div className="journey-item" key={index}>

            <div className="journey-dot"></div>

            <div>
              <span>{item.period}</span>

              <h4>{item.position}</h4>

              <p>{item.organization}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default About