function Skills() {
  const skillGroups = [
    {
      title: 'Frontend Development',
      skills: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Responsive Design'
      ]
    },
    {
      title: 'Programming & Database',
      skills: [
        'Java',
        'Python',
        'C++',
        'MySQL'
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        'Git',
        'GitHub',
        'VS Code',
        'Figma'
      ]
    },
    {
      title: 'Currently Learning',
      skills: [
        'Advanced React',
        'UI/UX Design',
        'React Hooks',
        'Sass / SCSS'
      ]
    }
  ]

  return (
    <section id="skills">
      <p className="section-label">WHAT I KNOW</p>

      <h2 className="section-title">
        Skills & <span className="gold-text">Technologies.</span>
      </h2>

      <p className="hero-description">
        Technologies and tools I use as I continue
        learning and growing in the field of IT.
      </p>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills