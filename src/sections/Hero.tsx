import { profile } from '../data/profile'
import './Section.css'

export function Hero() {
  return (
    <section id="hero" className="section section--hero">
      <div className="section__inner hero">
        <div className="hero__badge" aria-hidden="true">
          <span className="hero__avatar">{profile.avatarInitials}</span>
        </div>
        <p className="eyebrow">Hello — I&apos;m</p>
        <h1 className="hero__title">{profile.name}</h1>
        <p className="hero__subtitle">{profile.title}</p>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary">
            View projects
          </a>
          <a href="#contact" className="btn btn--ghost">
            Get in touch
          </a>
        </div>
        <p className="hero__meta">
          <span>{profile.location}</span>
          <span className="dot" aria-hidden="true" />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
      </div>
    </section>
  )
}
