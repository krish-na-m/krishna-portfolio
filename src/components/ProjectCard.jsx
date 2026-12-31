function ProjectCard({ project, number }) {
  return (
    <article className={`project-card bg-${project.color}`}>
      <p className="project-card__meta">
        No. 0{number} — {project.year}
      </p>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__description">{project.description}</p>
      <p className="project-card__tech">{project.tech.join(' · ')}</p>

      {/* The links only appear once their URLs are added in portfolioData.js */}
      {(project.githubUrl || project.liveUrl) && (
        <div className="project-card__links">
          {project.githubUrl && (
            <a className="button" href={project.githubUrl} target="_blank" rel="noreferrer">
              Code<span className="sr-only"> for {project.title} (opens in a new tab)</span>
            </a>
          )}
          {project.liveUrl && (
            <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">
              Live demo<span className="sr-only"> of {project.title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}

export default ProjectCard
