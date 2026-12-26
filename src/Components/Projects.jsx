import { projects } from '../content'
import Icon from './Icon'

const Projects = () => (
  <section id="projects" className="wrap section">
    <h2 data-reveal>Projects I've built and shipped</h2>
    <div className="bento">
      {projects.map(project => (
        <article className={`card ${project.id}`} key={project.id} data-reveal>
          <div className="card-text">
            <h3>{project.name}</h3>
            <p>{project.text}</p>
            <ul className="chips" aria-label="Technologies">{project.tech.map(item => <li key={item}>{item}</li>)}</ul>
            <div className="card-links">
              <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}>Live demo <Icon name="external" /></a>
              <a href={project.code} target="_blank" rel="noreferrer" aria-label={`${project.name} source code`}>Source code <Icon name="github" /></a>
              {project.api && <a href={project.api} target="_blank" rel="noreferrer" aria-label={`${project.name} backend code`}>Backend code <Icon name="github" /></a>}
            </div>
          </div>
          <div className="shot">
            <img src={project.image} alt={project.alt} width="1200" height={project.height} loading="lazy" decoding="async" />
          </div>
        </article>
      ))}
      <a className="card more" href="https://github.com/yashjaiswal-only" target="_blank" rel="noreferrer" data-reveal>
        <Icon name="github" />
        <span>See all my projects on GitHub</span>
        <Icon name="external" />
      </a>
    </div>
  </section>
)

export default Projects
