const ProjectCard = ({
  title,
  description,
  techStack = [],
  category,
  onSelect,
  featured = false,
  children
}) => {

  // JSX IF STATEMENT (handled before return)
  if (!title || !description) {
    return null
  }

  // CSS-in-JS: dynamic style object
  const cardStyle = {
    borderColor: featured ? '#F2A900' : undefined,
    boxShadow: featured ? '0 0 32px rgba(72, 214, 176, 0.18)' : undefined
  }

  return (
    <article className={`project-card ${featured ? 'featured' : ''}`} style={cardStyle}>
      <div className="project-icon">✦</div>

      <span className={featured ? 'project-badge project-badge-featured' : 'project-badge'}>
        {featured ? '★ Featured' : category}
      </span>

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="project-tech">
        {techStack.length > 0 ? (
          techStack.map((tech) => <span key={tech}>{tech}</span>)
        ) : (
          <span>No technologies listed</span>
        )}
      </div>

      {children}

      <button
        className="project-button"
        onClick={() => onSelect?.(title)}
        type="button"
        aria-label={`View details about ${title}`}
        title={`View ${title} details`}
      >
        View Details ↗
      </button>
    </article>
  )
}

export default ProjectCard