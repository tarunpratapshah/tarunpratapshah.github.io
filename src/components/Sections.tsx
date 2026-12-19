import {
  about,
  activities,
  awards,
  beyond,
  education,
  experience,
  gallery,
  publications,
  research,
  skills,
  type Item,
} from '../data/profile'
import { InterestIcon } from './Icons'
import { Section, SubHeading } from './Shared'

/** Items still flagged `placeholder` in profile.ts are not shown on the site. */
const real = <T extends { placeholder?: boolean }>(xs: T[]) => xs.filter((x) => !x.placeholder)

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="about-grid">
        <div className="prose">
          {about.bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <aside className="statement" aria-label={about.statementLabel}>
          <p className="statement-label">{about.statementLabel}</p>
          <p className="statement-text">{about.statement}</p>
        </aside>
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" title="Professional journey" kicker="Experience">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.start + e.place} className={`tl-item${e.current ? ' tl-item--current' : ''}`}>
            <p className="tl-date">
              <time>{e.start}</time> – <time>{e.end}</time>
            </p>
            <div className="tl-body">
              <h3 className="tl-role">
                {e.role}
                {e.specialty && <span className="tl-specialty"> · {e.specialty}</span>}
              </h3>
              <p className="tl-place">
                {e.place}
                {e.location && `, ${e.location}`}
              </p>
              <p className="tl-summary">{e.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="edu-grid">
        {education.degrees.map((d) => (
          <article key={d.title} className="edu-item">
            <p className="edu-year">{d.year}</p>
            <h3 className="edu-title">{d.title}</h3>
            <p className="edu-inst">{d.institution}</p>
            <p className="edu-detail">{d.detail}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function ItemList({ items, className = '' }: { items: Item[]; className?: string }) {
  return (
    <ul className={`dot-list ${className}`}>
      {real(items).map((i) => (
        <li key={i.title}>
          <span className="dot-title">{i.title}</span>
          {i.detail && <span className="dot-detail">{i.detail}</span>}
          {i.date && <span className="dot-date">{i.date}</span>}
        </li>
      ))}
    </ul>
  )
}

export function Research() {
  return (
    <Section id="research" title="Research & audit" kicker="Research">
      <SubHeading>Interests</SubHeading>
      <ul className="tag-list tag-list--plain">
        {research.interests.map((i) => (
          <li key={i} className="tag">
            {i}
          </li>
        ))}
      </ul>

      <SubHeading>Audit and quality improvement</SubHeading>
      <ol className="project-list">
        {research.projects.map((p) => (
          <li key={p.title + p.date}>
            <p className="project-meta">
              {p.type} · {p.date}
            </p>
            <h4 className="project-title">{p.title}</h4>
            <p className="project-detail">
              <span className="project-role">{p.role}.</span> {p.detail}
            </p>
          </li>
        ))}
      </ol>

      {!research.ongoing.placeholder && (
        <>
          <SubHeading>{research.ongoing.title}</SubHeading>
          <p className="muted">{research.ongoing.detail}</p>
        </>
      )}
    </Section>
  )
}

export function Publications() {
  return (
    <Section id="publications" title="Publications & presentations" kicker="Publications">
      <ol className="citations">
        {real(publications).map((c) => (
          <li key={c.title}>
            <p className="cite-type">{c.type}</p>
            <p className="cite">
              {c.authors}. {c.title}. <em>{c.venue}</em>. {c.year}.
              {c.note && <span className="cite-note"> {c.note}.</span>}
            </p>
            {c.doi && (
              <p className="cite-links">
                <a href={`https://doi.org/${c.doi}`} target="_blank" rel="noopener noreferrer">
                  doi:{c.doi}
                </a>
              </p>
            )}
          </li>
        ))}
      </ol>

      <SubHeading>Presentations, teaching and conferences</SubHeading>
      <ItemList items={activities} />
    </Section>
  )
}

export function Awards() {
  return (
    <Section id="awards" title="Awards & certifications" kicker="Awards">
      <div className="two-col">
        <div>
          <SubHeading>Recognition</SubHeading>
          <ItemList items={awards} />
        </div>
        <div>
          <SubHeading>Courses and certification</SubHeading>
          <ItemList items={education.courses} />
        </div>
      </div>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Clinical skills">
      <dl className="skill-groups">
        {skills.map((g) => (
          <div key={g.label} className="skill-group">
            <dt>{g.label}</dt>
            <dd>
              <ul className="tag-list">
                {real(g.items).map((s) => (
                  <li key={s.name} className="tag">
                    {s.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function Gallery() {
  return (
    <Section id="gallery" title="Gallery">
      <ul className="gallery">
        {gallery.map((g) => (
          <li key={g.src} className={`gallery-item${g.full ? ' gallery-item--full' : g.wide ? ' gallery-item--wide' : ''}`}>
            <figure>
              <a href={g.src} target="_blank" rel="noopener" aria-label={`Open full image: ${g.caption}`}>
                <img src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" decoding="async" />
              </a>
              <figcaption>{g.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Beyond() {
  return (
    <Section id="beyond" title="Beyond medicine" tint>
      <ul className="interests">
        {real(beyond).map((b) => (
          <li key={b.title}>
            <InterestIcon name={b.icon} size={22} className="interest-icon" />
            <div>
              <h3 className="interest-title">{b.title}</h3>
              <p className="interest-text">
                {b.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
