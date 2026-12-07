function ProjectCard({
  title,
  description,
  techStack = [],
  onSelect,
  featured = false
}) {
  // JSX IF STATEMENT
  if (!title || !description) {
    return null
  }

  return (
    <article
      className={`project-card ${featured ? 'featured' : ''}`}
      style={{
        borderColor: featured ? '#F2A900' : undefined
      }}
    >
      <div className="project-icon">✦</div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="project-tech">
        {techStack.length > 0 ? (
          techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))
        ) : (
          <span>No technologies listed</span>
        )}
      </div>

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