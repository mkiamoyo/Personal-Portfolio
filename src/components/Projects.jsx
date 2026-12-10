import { useState, useMemo, useCallback, useTransition } from 'react'

import ProjectCard from './ProjectCard'
import Modal from './Modal'
import projectsData from '../data/projectsData'

const FILTERS = ['All', ...new Set(projectsData.map((project) => project.category))]

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [visibleFilter, setVisibleFilter] = useState('All')
  const [isPending, startTransition] = useTransition()

  // Cached filtering
  const filteredProjects = useMemo(
    () =>
      visibleFilter === 'All'
        ? projectsData
        : projectsData.filter((project) => project.category === visibleFilter),
    [visibleFilter]
  )

  const handleFilterChange = useCallback((filter) => {
    setActiveFilter(filter) // urgent: button highlight
    startTransition(() => setVisibleFilter(filter)) // non-blocking: list update
  }, [])

  const handleCloseModal = useCallback(() => setSelectedProject(null), [])

  return (
    <section id="projects">
      <p className="section-label">MY WORK</p>

      <h2 className="section-title">
        Featured <span className="gold-text">Projects.</span>
      </h2>

      <div className="filter-bar" role="group" aria-label="Filter projects by category">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            className={activeFilter === filter ? 'active' : ''}
            onClick={() => handleFilterChange(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className={`project-grid ${isPending ? 'is-pending' : ''}`}>
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
              onSelect={() => setSelectedProject(project)}
            >
              <small className="project-meta">{project.techStack.length} technologies used</small>
            </ProjectCard>
          ))
        ) : (
          <p>No projects found.</p>
        )}
      </div>

      <Modal isOpen={!!selectedProject} onClose={handleCloseModal} title={selectedProject?.title}>
        {selectedProject && (
          <>
            <p>{selectedProject.description}</p>
            <p>Technologies: {selectedProject.techStack.join(', ')}</p>
            <p>Category: {selectedProject.category}</p>
          </>
        )}
      </Modal>
    </section>
  )
}

export default Projects
