import type { ReactNode } from 'react'
import type { Interest } from '../data/profile'

type IconProps = { size?: number; className?: string }

function Svg({ size = 18, className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  )
}

export const MailIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </Svg>
)

export const DownloadIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
  </Svg>
)

export const LinkedInIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M7.5 10v6.5M7.5 7.3v.1M11 16.5V10m0 3c0-1.7 1-3 2.6-3 1.5 0 2.4 1 2.4 2.8v3.7" />
  </Svg>
)

export const ScholarIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m2.5 9.5 9.5-6 9.5 6-9.5 6z" />
    <path d="M6.5 12v4.2c1.4 1.4 3.3 2.3 5.5 2.3s4.1-.9 5.5-2.3V12" />
  </Svg>
)

export const OrcidIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 10.5v5.5M9 8v.1M12 16V8.5h2a3.75 3.75 0 0 1 0 7.5z" />
  </Svg>
)

export const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Svg>
)

export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
)

const interestPaths: Record<Interest['icon'], ReactNode> = {
  travel: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5C6.5 4.5 9.3 4.6 12 6.5v13c-2.7-1.9-5.5-2-8-1z" />
      <path d="M20 5.5c-2.5-1-5.3-.9-8 1v13c2.7-1.9 5.5-2 8-1z" />
    </>
  ),
  sport: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5.6 5.6c3.4 3.4 3.4 9.4 0 12.8M18.4 5.6c-3.4 3.4-3.4 9.4 0 12.8" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  hands: (
    <>
      <path d="M12 20s-7-4.3-7-9.5A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.5C19 15.7 12 20 12 20z" />
    </>
  ),
  community: (
    <>
      <circle cx="8" cy="9" r="2.5" />
      <circle cx="16" cy="9" r="2.5" />
      <path d="M3.5 18c.6-2.6 2.3-4 4.5-4s3.9 1.4 4.5 4M11.5 18c.6-2.6 2.3-4 4.5-4s3.9 1.4 4.5 4" />
    </>
  ),
}

export function InterestIcon({ name, ...p }: IconProps & { name: Interest['icon'] }) {
  return <Svg {...p}>{interestPaths[name]}</Svg>
}

/** Thin ECG trace used as a quiet divider. */
export function EcgLine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        d="M0 24h250l8-10 7 10h12l6 6 9-28 9 34 7-12h12l10-6 9 6h271"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
