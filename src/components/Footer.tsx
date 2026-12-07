import { profile } from '../data/profile'
import { ContactLinks } from './Shared'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">
            {profile.honorific} {profile.name}
          </p>
          <p className="footer-meta">
            {profile.designation}, {profile.institution.split(',')[0]}
          </p>
          <p className="footer-meta">© {year} {profile.name}. Personal website; not a clinical service.</p>
        </div>
        <ContactLinks compact />
      </div>
    </footer>
  )
}
