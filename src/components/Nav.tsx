import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { CloseIcon, DownloadIcon, MenuIcon } from './Icons'

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'awards', label: 'Awards' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'beyond', label: 'Beyond Medicine' },
]

/** Tracks which section is in the reading zone of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.3
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(atBottom ? ids[ids.length - 1] : current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [ids])
  return active
}

const ids = navItems.map((n) => n.id)

export function Nav() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Main">
        <a href="#home" className="nav-name" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-list"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
        <ul id="nav-list" className={`nav-list${open ? ' is-open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : undefined}
                aria-current={active === item.id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a className="nav-cv" href={profile.cv.href} download={profile.cv.filename}>
              <DownloadIcon size={15} /> Download CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
