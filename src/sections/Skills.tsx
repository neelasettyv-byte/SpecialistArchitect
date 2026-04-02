import { profile } from '../data/profile'
import './Section.css'

export function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="section__inner">
        <h2 className="section__title">Skills</h2>
        <p className="section__lead">Tools and technologies I use most often.</p>
        <ul className="skill-grid">
          {profile.skills.map((s) => (
            <li key={s.name} className="skill-card">
              <div className="skill-card__head">
                <span className="skill-card__name">{s.name}</span>
                <span className="skill-card__pct">{s.level}%</span>
              </div>
              <div className="skill-card__bar" role="presentation">
                <span style={{ width: `${s.level}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
