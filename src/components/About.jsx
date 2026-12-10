import factsData from '../data/factsData'
import educationData from '../data/educationData'
import leadershipData from '../data/leadershipData'

const About = () => (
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
          I'm Mari Krisha Iana Condicion Amoyo, a second-year
          Bachelor of Science in Information Technology student
          at Asia Pacific College.
        </p>

        <p className="about-description">
          My journey into Information Technology wasn't exactly
          what I originally planned. I once dreamed of pursuing
          Accountancy, but as I explored the world of technology,
          I discovered new interests and possibilities that led
          me to where I am today.
        </p>

        <p className="about-description">
          I'm someone who enjoys exploring different things,
          especially when they involve numbers, mathematics,
          logical thinking, and problem-solving. I'm also
          interested in automation and artificial intelligence,
          and I'm looking forward to expanding my knowledge
          and discovering what I can create through technology.
        </p>

        <p className="about-description">
          Beyond academics, I enjoy playing Call of Duty: Mobile,
          cooking, listening to music, and going on morning or
          evening walks. I also love capturing beautiful sceneries,
          especially sunsets, the moon, and other little things
          that catch my eye.
        </p>

        <p className="about-description">
          I'm still learning, growing, and figuring out my path
          in the IT industry, but I'm excited about the
          opportunities ahead and the things I have yet to discover.
        </p>

        <div className="about-quote">
          "Through endless skies, a quiet soul still flies."
        </div>
      </div>

      <div className="about-info-card">
        <figure className="about-photo">
          <img
            src={`${import.meta.env.BASE_URL}images/profile.png`}
            alt="Mari Krisha Iana Amoyo"
            width="400"
            height="500"
          />
        </figure>

        <p className="about-card-label">02 / PERSONAL DETAILS</p>

        {factsData.map(({ id, label, value }) => (
          <div className="info-item" key={id}>
            <span>{label}</span>
            <p>{value}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="about-journey">
      <p className="about-card-label">03 / EDUCATIONAL BACKGROUND</p>

      {educationData.map(({ id, period, level, school, location, details }) => (
        <div className="journey-item" key={id}>
          <div className="journey-dot"></div>

          <div>
            <span>{period} · {level}</span>
            <h4>{school}</h4>
            <p>{location}</p>

            {details.map((detail) => (
              <p key={detail}>• {detail}</p>
            ))}
          </div>
        </div>
      ))}
    </div>

    <div className="about-journey">
      <p className="about-card-label">
        04 / LEADERSHIP & ORGANIZATIONAL EXPERIENCE
      </p>

      {leadershipData.map(({ id, organization, period, roles }) => (
        <div className="journey-item" key={id}>
          <div className="journey-dot"></div>

          <div>
            <span>{period}</span>
            <h4>{organization}</h4>

            <ul className="role-list">
              {roles.map((role) => (
                <li key={role.id}>
                  <strong>{role.position}</strong>
                  <span>{role.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default About
