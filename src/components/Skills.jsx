
/* eslint-disable react-refresh/only-export-components */
import skillsData from '../data/skillsData'
import withLogger from '../hoc/withLogger'

const Skills = () => (
  <section id="skills">
    <p className="section-label">WHAT I KNOW</p>

    <h2 className="section-title">
      Skills & <span className="gold-text">Technologies.</span>
    </h2>

    <p className="hero-description">
      A collection of programming languages, technologies, and
      tools I have explored and used through academic activities,
      projects, and hands-on learning experiences.
    </p>

    <div className="skills-grid">
      {skillsData.map(({ id, category, skills }) => (
        <div className="skill-card" key={id}>
          <h3>{category}</h3>

          <div className="skill-tags">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
)

export default withLogger(Skills, 'Skills')