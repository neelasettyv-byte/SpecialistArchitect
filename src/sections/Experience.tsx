import { profile } from '../data/profile'
import './Section.css'

export function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="section__inner">
        <h2 className="section__title">Experience</h2>
        <p className="section__lead">Roles and impact—tailor to your résumé.</p>
        <ol className="timeline">
          {profile.experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true" />
              <div className="timeline__body">
                <p className="timeline__period">{job.period}</p>
                <h3 className="timeline__role">
                  {job.role} · <span className="timeline__company">{job.company}</span>
                </h3>
                <ul className="timeline__bullets">
                  {job.bullets.map((b) => (
                    <li key={b.slice(0, 48)}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
