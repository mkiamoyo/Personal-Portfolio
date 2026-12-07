
import { useState, useMemo, useCallback } from 'react'

import ProjectCard from './ProjectCard'
import Modal from './Modal'

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')

  const projects = [
    {
      id: 1,
      title: 'Personal Portfolio',
      description: 'A personal website showcasing my profile and skills.',
      techStack: ['React', 'CSS'],
      category: 'Web Development',
      featured: true
    },
    {
      id: 2,
      title: 'Web Development Project',
      description: 'A project demonstrating my web development knowledge.',
      techStack: ['HTML', 'CSS', 'JavaScript'],
      category: 'Web Development',
      featured: false
    },
    {
      id: 3,
      title: 'Creative UI Design',
      description: 'An exploration of modern and creative interface design.',
      techStack: ['UI/UX', 'Figma'],
      category: 'Design',
      featured: false
    }
  ]

  const filters = ['All', 'Web Development', 'Design']

  // MEMOIZED PROJECT FILTERING
  const filteredProjects = useMemo(() => {
    return activeFilter === 'All'
      ? projects
      : projects.filter(
          project => project.category === activeFilter
        )
  }, [activeFilter])

  // MEMOIZED EVENT HANDLERS
  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project)
  }, [])

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null)
  }, [])

  const handleFilterChange = useCallback((filter) => {
    setActiveFilter(filter)
  }, [])

  return (
    <section id="projects">
      <p className="section-label">MY WORK</p>

      <h2 className="section-title">
        Featured <span className="gold-text">Projects.</span>
      </h2>

      {/* PROJECT FILTERS */}
      <div className="project-filters">
        {filters.map(filter => (
          <button
            key={filter}
            type="button"
            className={
              activeFilter === filter ? 'active' : ''
            }
            onClick={() => handleFilterChange(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* PROJECT CARDS */}
      <div className="project-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              {...project}
              onSelect={() => handleSelectProject(project)}
            />
          ))
        ) : (
          <p>No projects found.</p>
        )}
      </div>

      {/* PROJECT MODAL */}
      <Modal
        isOpen={!!selectedProject}
        onClose={handleCloseModal}
        projectTitle={selectedProject?.title}
      >
        {selectedProject && (
          <>
            <p>{selectedProject.description}</p>

            <p>
              Technologies: {selectedProject.techStack.join(', ')}
            </p>

            <p>
              Category: {selectedProject.category}
            </p>
          </>
        )}
      </Modal>
    </section>
  )
}

export default Projects