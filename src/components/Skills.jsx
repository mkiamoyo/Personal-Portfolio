function Skills() {
  const skillGroups = [
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React']
    },
    {
      title: 'Tools & Technologies',
      skills: ['Git', 'GitHub', 'VS Code', 'Figma']
    },
    {
      title: 'Currently Learning',
      skills: ['Responsive Design', 'UI/UX', 'Advanced React']
    }
  ]

  return (
    <section id="skills">
      <p className="section-label">WHAT I KNOW</p>
      <h2 className="section-title">
        Skills & <span className="gold-text">Technologies.</span>
      </h2>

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