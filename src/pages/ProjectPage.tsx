import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import {
  getMediaUrl,
  getProjectDescription,
  getProjects,
  type WordPressProject,
} from '../lib/wordpress'
import TechnologyTags from '../components/TechnologyTags';

function ProjectPage() {
  const { slug } = useParams()
  const [projects, setProjects] = useState<WordPressProject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [thumbnail, setThumbnail] = useState<{
    mediaId: number
    url: string
  } | null>(null)

  useEffect(() => {
    let cancelled = false

    getProjects()
      .then((data) => {
        if (!cancelled) setProjects(data)
      })
      .catch((requestError: unknown) => {
        if (!cancelled) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Could not load this project',
          )
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const project = projects.find((item) => item.slug === slug)
  const description = project ? getProjectDescription(project) : ''
  const mediaId = project?.acf.project_thumbnail
  const thumbnailUrl =
    thumbnail && thumbnail.mediaId === mediaId ? thumbnail.url : null

  useEffect(() => {
    if (!mediaId) return

    let cancelled = false

    getMediaUrl(mediaId)
      .then((url) => {
        if (!cancelled) setThumbnail({ mediaId, url })
      })
      .catch((mediaError: unknown) => {
        if (!cancelled) {
          console.error('Could not load project thumbnail:', mediaError)
        }
      })

    return () => {
      cancelled = true
    }
  }, [mediaId])

  if (loading) return <p>Loading project…</p>
  if (error) return <p role="alert">{error}</p>
  if (!project || project.acf.project_url?.trim() || !description) {
    return (
      <section>
        <h1 className="text-3xl font-semibold">Project not found</h1>
        <p className="mt-4 text-stone-400">
          This project does not have a local detail page.
        </p>
        <Link className="mt-6 inline-block underline" to="/projects">
          Back to projects
        </Link>
      </section>
    )
  }

  return (
    <article className="project-article">
      <Link className="mb-6 inline-block text-sm text-stone-400 hover:text-white" to="/projects">
        ← All projects
      </Link>
      <h1 className="text-3xl font-semibold">{project.title.rendered}</h1>
      <p className="mt-2 text-sm text-stone-400">
        Worked on: {formatProjectDate(project.acf.start_date)} –{' '}
        {project.acf.end_date
          ? formatProjectDate(project.acf.end_date)
          : 'Present'}
      </p>
      {thumbnailUrl && (
        <img
          className="mt-6 w-full rounded-2xl object-cover"
          src={thumbnailUrl}
          alt={`${project.title.rendered} project thumbnail`}
        />
      )}

      <TechnologyTags technologies={project.acf.technologies.split(',').map((item) => item.trim()).filter(Boolean)} />
      <div dangerouslySetInnerHTML={{ __html: description }} />
    </article>
  )
}

function formatProjectDate(date: string): string {
  if (!/^\d{6,8}$/.test(date)) return 'Date unavailable'

  const year = Number(date.slice(0, 4))
  const month = Number(date.slice(4, 6))
  if (month < 1 || month > 12) return 'Date unavailable'

  return new Intl.DateTimeFormat('en-IE', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)))
}

export default ProjectPage
