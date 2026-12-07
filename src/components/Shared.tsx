import type { ReactNode } from 'react'
import { profile, type Link } from '../data/profile'
import { DownloadIcon, LinkedInIcon, MailIcon, OrcidIcon, ScholarIcon } from './Icons'

/** Editorial section: heading column on the left, content on the right. */
export function Section({
  id,
  title,
  kicker,
  children,
  tint,
}: {
  id: string
  title: string
  kicker?: string
  children: ReactNode
  tint?: boolean
}) {
  return (
    <section id={id} className={`section${tint ? ' section--tint' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="container section-grid">
        <header className="section-head">
          {kicker && <p className="kicker">{kicker}</p>}
          <h2 id={`${id}-title`}>{title}</h2>
        </header>
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="subhead">{children}</h3>
}

const linkIcons: Record<string, (p: { size?: number }) => ReactNode> = {
  LinkedIn: LinkedInIcon,
  'Google Scholar': ScholarIcon,
  ORCID: OrcidIcon,
}

function ProfileLink({ link }: { link: Link }) {
  const Icon = linkIcons[link.label]
  if (link.placeholder || !link.href) return null // hidden until a real URL is added
  return (
    <li>
      <a className="contact-link" href={link.href} target="_blank" rel="noopener noreferrer">
        {Icon && <Icon size={16} />}
        {link.label}
      </a>
    </li>
  )
}

/** Email, profile links and CV, used in the hero and the footer. */
export function ContactLinks({ compact = false }: { compact?: boolean }) {
  return (
    <ul className={`contact-links${compact ? ' contact-links--compact' : ''}`}>
      <li>
        <a className="contact-link" href={`mailto:${profile.email}`}>
          <MailIcon size={16} />
          {profile.email}
        </a>
      </li>
      {profile.links.map((l) => (
        <ProfileLink key={l.label} link={l} />
      ))}
      <li>
        <a className="contact-link" href={profile.cv.href} download={profile.cv.filename}>
          <DownloadIcon size={16} />
          Download CV (PDF)
        </a>
      </li>
    </ul>
  )
}
