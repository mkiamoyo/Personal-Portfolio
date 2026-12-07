function ProjectCard({ title, description, techStack = [], onSelect }) {
  return (
    <article className="project-card">
      <div className="project-icon">✦</div>

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="project-tech">
        {techStack.map((tech, index) => (
          <span key={index}>{tech}</span>
        ))}
      </div>

      <button
        className="project-button"
        onClick={() => onSelect?.(title)}
      >
        View Details ↗
      </button>
    </article>
  )
}

export default ProjectCard