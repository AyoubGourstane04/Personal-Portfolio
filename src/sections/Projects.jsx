import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react'
import { github, projects } from '../profile'

function ProjectCard({ project }) {
  const { image, alt, title, description, tags, demo, repo, backend, url } = project
  return <article>
    <div className="preview">
      <img src={'/projects/' + image} alt={alt || title} loading="lazy" />
    </div>
    <div className="details">
      <h3>{title}</h3>
      <p>{description}</p>
      <ul>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <div className="links">
        {demo && <a href={demo}>Live demo <ArrowUpRight /></a>}
        <a href={url || github + '/' + repo}><Github /> {backend ? 'Frontend' : 'Source code'}</a>
        {backend && <a href={github + '/' + backend}><Github /> Backend</a>}
      </div>
    </div>
  </article>
}

export function Projects() {
  const [expanded, setExpanded] = useState(false)
  return <section id="projects">
    <div className="heading">
      <h2>Selected projects<span>.</span></h2>
      <a href={github + '?tab=repositories'}>All repositories <ArrowUpRight /></a>
    </div>
    <div className="grid" id="work">
      {projects.slice(0, expanded ? projects.length : 4).map(project =>
        <ProjectCard key={project.title} project={project} />)}
    </div>
    <button className="outline more" aria-controls="work" aria-expanded={expanded}
      onClick={() => {
        if (expanded) document.querySelector('#projects').scrollIntoView()
        setExpanded(!expanded)
      }}>
      {expanded ? 'Show fewer projects' : 'Show more projects'} <ChevronDown />
    </button>
  </section>
}
