import { profile } from '../data/profile'
import './Section.css'

export function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section__inner">
        <h2 className="section__title">Projects</h2>
        <p className="section__lead">Highlighted work—replace with your own case studies.</p>
        <ul className="project-grid">
          {profile.projects.map((p) => (
            <li key={p.title} className="project-card">
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.description}</p>
              <ul className="project-card__tags">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-card__links">
                <a href={p.links.live} className="link-arrow">
                  Live
                </a>
                <a href={p.links.repo} className="link-arrow" target="_blank" rel="noreferrer">
                  Source
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
