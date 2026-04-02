import { profile } from '../data/profile'
import './Section.css'

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section__inner section__inner--narrow">
        <h2 className="section__title">Contact</h2>
        <p className="section__lead">
          Prefer email? Send a note—I typically reply within a couple of days.
        </p>
        <div className="contact-block">
          <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg">
            Email {profile.name.split(' ')[0]}
          </a>
          <ul className="contact-socials">
            <li>
              <a href={profile.social.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.social.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.social.twitter} target="_blank" rel="noreferrer">
                X / Twitter
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
