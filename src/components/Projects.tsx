import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import {
  getProjects,
  type WordPressProject,
} from '../lib/wordpress'
import ProjectCard from './ProjectCard'

function Projects() {
  const { pathname } = useLocation()
  const [projects, setProjects] = useState<WordPressProject[]>([])
  const [error, setError] = useState<string | null>(null)
  const sortedProjects = [...projects].sort((a, b) => {
    const dateA = a.acf.end_date || a.acf.start_date || a.date
    const dateB = b.acf.end_date || b.acf.start_date || b.date
    return dateB.localeCompare(dateA)
  })
  const visibleProjects = pathname === '/' ? sortedProjects.slice(0, 6) : sortedProjects

  useEffect(() => {
    getProjects()
    .then((data) => {
        console.log('WordPress projects:', data)
        setProjects(data)
      })
      .catch((error: unknown) => {
        setError(
          error instanceof Error ? error.message : 'Could not load projects',
        )
      })
  }, [])

  return (
    <section id="projects" className="scroll-mt-8">
      <h2 className="text-center text-2xl font-bold uppercase tracking-wide text-sky-400">
        Work Projects
      </h2>
      {error && <p role="alert">{error}</p>}

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <div
            key={project.id}
            className={pathname === '/' && index >= 4 ? 'hidden lg:block' : undefined}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      {pathname !== '/projects' && (
        <div className="mt-6 flex justify-center">
          <Link
            to="/projects"
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-stone-900 hover:bg-stone-200"
          >
            All Projects
          </Link>
        </div>
      )}
    </section>
  )
}

export default Projects
