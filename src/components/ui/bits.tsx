import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { Icon } from './Icon'

/** Renders any [bracketed] placeholder inside copy as a visibly marked span. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('[') && p.endsWith(']') ? (
          <span key={i} className="ph" title="Placeholder: to be confirmed">{p}</span>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

/** Encapsulated section label. */
export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="pill">
      <span className="pill__dot" aria-hidden="true" />
      {children}
    </span>
  )
}

export const DEMO_URL = 'https://cal.com/dyrect-co/platform-demo'

export function DemoButton({ variant = 'primary', size }: { variant?: 'primary' | 'ember'; size?: 'sm' }) {
  return (
    <a href={DEMO_URL} target="_blank" rel="noopener" className={`btn btn--${variant}${size === 'sm' ? ' btn--sm' : ''}`}>
      Book a demo <Icon name="arrowRight" size={16} />
    </a>
  )
}

/** Tara means "star": a glowing star with diffraction spikes, like a telescope image, on a night-sky tile. */
export function StarMark({ className = 'logo__mark', bare = false }: { className?: string; bare?: boolean }) {
  const spike = (r: number, w: number) => `M32 ${32 - r} L${32 + w} 32 L32 ${32 + r} L${32 - w} 32 Z`
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="tara-sky" cx="32" cy="32" r="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2A1208" />
          <stop offset="0.55" stopColor="#0E0907" />
          <stop offset="1" stopColor="#050505" />
        </radialGradient>
        <radialGradient id="tara-glow" cx="32" cy="32" r="20" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF9A4D" stopOpacity="0.85" />
          <stop offset="0.4" stopColor="#EE6A2C" stopOpacity="0.3" />
          <stop offset="1" stopColor="#EE6A2C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tara-spike" cx="32" cy="32" r="29" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF6E5" />
          <stop offset="0.2" stopColor="#FFC07A" />
          <stop offset="0.6" stopColor="#EE6A2C" />
          <stop offset="1" stopColor="#B8361A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tara-core" cx="31" cy="31" r="8.5" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.4" stopColor="#FFF1D6" />
          <stop offset="0.75" stopColor="#FFB067" stopOpacity="0.8" />
          <stop offset="1" stopColor="#EE6A2C" stopOpacity="0" />
        </radialGradient>
      </defs>
      {!bare && (
        <>
          <rect width="64" height="64" rx="15" fill="url(#tara-sky)" />
          <circle cx="13" cy="15" r="0.9" fill="#FFB067" opacity="0.7" />
          <circle cx="51" cy="49" r="0.8" fill="#FFB067" opacity="0.55" />
          <circle cx="49" cy="12" r="0.6" fill="#FFF1D6" opacity="0.6" />
        </>
      )}
      <circle cx="32" cy="32" r="20" fill="url(#tara-glow)" />
      <g fill="url(#tara-spike)">
        <path d={spike(29, 1.7)} />
        <path d={spike(27, 1.5)} transform="rotate(60 32 32)" />
        <path d={spike(27, 1.5)} transform="rotate(-60 32 32)" />
        <path d={spike(14, 1.1)} transform="rotate(90 32 32)" />
      </g>
      <circle cx="32" cy="32" r="8.5" fill="url(#tara-core)" />
      <circle cx="32" cy="32" r="3.4" fill="#FFFFFF" />
    </svg>
  )
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo${light ? ' logo--light' : ''}`} aria-label="Tara home">
      <StarMark bare />
      Tara
    </Link>
  )
}

export function Checklist({ items }: { items: readonly string[] }) {
  return (
    <ul className="checklist">
      {items.map((t) => (
        <li key={t}>
          <span className="checklist__tick"><Icon name="check" size={13} strokeWidth={3} /></span>
          <span><Rich text={t} /></span>
        </li>
      ))}
    </ul>
  )
}
