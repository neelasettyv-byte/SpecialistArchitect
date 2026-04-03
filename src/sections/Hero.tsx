import { useState } from 'react'
import { profile } from '../data/profile'
import defaultBanner from '../assets/hero-banner.svg'
import './Section.css'

export function Hero() {
  const { hero } = profile
  const publicSrc = `${import.meta.env.BASE_URL}${hero.publicHeroBannerFile}`
  const [bannerSrc, setBannerSrc] = useState(
    hero.usePublicHeroBanner ? publicSrc : defaultBanner,
  )

  return (
    <section id="hero" className="section section--hero">
      <div className="section__inner hero hero--split">
        <div className="hero__content">
          <div className="hero__badge" aria-hidden="true">
            <span className="hero__avatar">{profile.avatarInitials}</span>
          </div>
          <p className="eyebrow">Hello — I&apos;m</p>
          <h1 className="hero__title">{profile.name}</h1>
          <p className="hero__role-line">
            <span className="hero__role-primary">{hero.headlineRole}</span>
            <span className="hero__role-sep" aria-hidden="true">
              ·
            </span>
            <span className="hero__role-secondary">{hero.headlineSubtitle}</span>
          </p>
          <p className="hero__declaration">{hero.declaration}</p>
          <ul className="hero__expertise" aria-label="Areas of expertise">
            {hero.expertise.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View projects
            </a>
            <a href="#contact" className="btn btn--ghost">
              Get in touch
            </a>
          </div>
          <p className="hero__tagline">{profile.tagline}</p>
          <p className="hero__meta">
            <span>{profile.location}</span>
            <span className="dot" aria-hidden="true" />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
        </div>
        <figure className="hero__banner">
          <div className="hero__banner-frame">
            <img
              src={bannerSrc}
              alt=""
              className="hero__banner-img"
              width={800}
              height={520}
              decoding="async"
              onError={() => {
                if (bannerSrc !== defaultBanner) setBannerSrc(defaultBanner)
              }}
            />
          </div>
          {!hero.usePublicHeroBanner && (
            <figcaption className="hero__banner-caption">
              Replace with your photo: add <code>public/{hero.publicHeroBannerFile}</code> and set{' '}
              <code>usePublicHeroBanner: true</code> in <code>src/data/profile.ts</code>.
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
