import { categories } from '../data/categories.js'

export default function ProjectCard({ project }) {
  const category = categories.find((c) => c.id === project.category)
  const host = new URL(project.url).host

  return (
    <article className="card project" aria-labelledby={`p-${project.id}`}>
      <div className="project-top">
        <span className="status">
          <span className="status-dot" aria-hidden="true" />
          Live
        </span>
        {category && <span className="project-category">{category.name}</span>}
      </div>
      <h3 id={`p-${project.id}`} className="project-name">{project.name}</h3>
      <p className="project-desc">{project.description}</p>
      {project.tags?.length > 0 && (
        <ul className="tags" aria-label="Topics">
          {project.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
      )}
      <div className="project-actions">
        <a
          className="btn btn-primary"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} (opens in a new tab)`}
        >
          Open application
        </a>
        <span className="project-host">{host}</span>
      </div>
    </article>
  )
}
