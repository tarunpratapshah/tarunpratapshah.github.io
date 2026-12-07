import { profile } from '../data/profile'
import { EcgLine } from './Icons'
import { ContactLinks } from './Shared'

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-designation">
            {profile.designation}
            <span className="hero-institution">{profile.institution}</span>
          </p>
          <h1 id="hero-name" className="hero-name">
            {profile.honorific} {profile.name}
          </h1>
          <p className="hero-postnominals">{profile.postNominals}</p>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <dl className="hero-registration">
            {profile.registration.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
          <ContactLinks />
        </div>
        <figure className="hero-portrait">
          <div className="portrait-frame">
            <img
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              width={profile.portrait.width}
              height={profile.portrait.height}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </figure>
      </div>
      <div className="container">
        <EcgLine className="ecg" />
      </div>
    </section>
  )
}
