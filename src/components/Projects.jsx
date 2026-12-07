import { useState } from 'react'
import ProjectCard from './ProjectCard'
import Modal from './Modal'

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Personal Portfolio',
      description: 'A personal website showcasing my profile and skills.',
      techStack: ['React', 'CSS']
    },
    {
      id: 2,
      title: 'Web Development Project',
      description: 'A project demonstrating my web development knowledge.',
      techStack: ['HTML', 'CSS', 'JavaScript']
    },
    {
      id: 3,
      title: 'Creative UI Design',
      description: 'An exploration of modern and creative interface design.',
      techStack: ['UI/UX', 'CSS']
    }
  ]

  return (
    <section id="projects">
      <p className="section-label">MY WORK</p>
      <h2 className="section-title">
        Featured <span className="gold-text">Projects.</span>
      </h2>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            {...project}
            onSelect={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject?.title}
      >
        <p>{selectedProject?.description}</p>
        <p>
          Technologies: {selectedProject?.techStack.join(', ')}
        </p>
      </Modal>
    </section>
  )
}

export default Projects