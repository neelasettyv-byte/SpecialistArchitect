import { profile } from '../data/profile'
import './Section.css'

export function About() {
  return (
    <section id="about" className="section">
      <div className="section__inner">
        <h2 className="section__title">About</h2>
        <p className="section__lead">
          Senior full-stack background across modern frontends, polyglot backends, cloud, and AI-native delivery—edit details in{' '}
          <code>src/data/profile.ts</code>.
        </p>
        <div className="prose">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
