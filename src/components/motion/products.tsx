// Product drawings used inside the motion scenes, drawn for light backgrounds.

export function Washer({ code = 'E18', blink = true }: { code?: string; blink?: boolean }) {
  return (
    <svg viewBox="0 0 200 240" width="100%" height="100%">
      <defs>
        <linearGradient id="wBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9e9e4" />
          <stop offset="1" stopColor="#b9b9b3" />
        </linearGradient>
        <radialGradient id="wGlass" cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#4a4f57" />
          <stop offset="0.6" stopColor="#23262b" />
          <stop offset="1" stopColor="#121316" />
        </radialGradient>
      </defs>
      <rect x="6" y="4" width="188" height="232" rx="12" fill="url(#wBody)" />
      <rect x="6" y="4" width="188" height="44" rx="12" fill="#d6d6d0" />
      <rect x="6" y="40" width="188" height="8" fill="#d6d6d0" />
      <line x1="6" y1="48" x2="194" y2="48" stroke="#a9a9a3" />
      <rect x="16" y="14" width="36" height="22" rx="3" fill="#c4c4be" />
      <circle cx="160" cy="26" r="12" fill="#c9c9c3" stroke="#a3a39d" />
      <circle cx="160" cy="26" r="3" fill="#8f8f89" />
      <rect x="78" y="14" width="56" height="24" rx="4" fill="#0c0d0f" />
      <text x="106" y="31.5" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="14" fontWeight="700" fill="#EE6A2C" className={blink ? 'blink' : undefined}>
        {code}
      </text>
      <circle cx="100" cy="132" r="62" fill="#cfcfc9" stroke="#a7a7a1" strokeWidth="2" />
      <circle cx="100" cy="132" r="50" fill="url(#wGlass)" stroke="#8d8d87" strokeWidth="3" />
      <path d="M72 112 a36 36 0 0 1 30 -16" stroke="rgba(255,255,255,0.25)" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="160" y="118" width="8" height="28" rx="3" fill="#a9a9a3" />
      {/* drain filter hatch */}
      <rect x="18" y="206" width="38" height="20" rx="3" fill="#c6c6c0" stroke="#9e9e98" />
      <line x1="26" y1="216" x2="48" y2="216" stroke="#8e8e88" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Dishwasher({ leaking = false }: { leaking?: boolean }) {
  return (
    <svg viewBox="0 0 220 230" width="100%" height="100%">
      <defs>
        <linearGradient id="dBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dcdcd6" />
          <stop offset="1" stopColor="#9d9d97" />
        </linearGradient>
      </defs>
      {/* counter */}
      <rect x="0" y="0" width="220" height="12" fill="#cdb89a" />
      <rect x="14" y="12" width="192" height="198" rx="4" fill="url(#dBody)" />
      <rect x="14" y="12" width="192" height="26" fill="#c8c8c2" />
      <rect x="84" y="20" width="52" height="10" rx="2" fill="#0c0d0f" />
      <circle cx="152" cy="25" r="2.4" fill="#5FB38A" />
      <rect x="78" y="46" width="64" height="8" rx="4" fill="#8c8c86" />
      <line x1="22" y1="200" x2="198" y2="200" stroke="#7e7e78" strokeWidth="2" />
      {/* kick plate */}
      <rect x="14" y="210" width="192" height="12" fill="#8f8f89" />
      {/* water */}
      <g className={leaking ? 'leak on' : 'leak'}>
        <ellipse cx="96" cy="226" rx="70" ry="5" fill="#6f9fc4" opacity="0.55" />
        <circle className="drip d1" cx="70" cy="206" r="2.6" fill="#8fbbe0" />
        <circle className="drip d2" cx="112" cy="206" r="2.2" fill="#8fbbe0" />
      </g>
    </svg>
  )
}

export function Treadmill() {
  return (
    <svg viewBox="0 0 120 80" width="100%" height="100%">
      <rect width="120" height="80" fill="#2a2a2e" />
      <path d="M14 62 L98 50 L104 58 L20 70 Z" fill="#4a4a50" />
      <path d="M92 50 L96 18 L102 18 L100 52" fill="#5a5a60" />
      <rect x="88" y="12" width="22" height="9" rx="2" fill="#6a6a70" />
      <rect x="20" y="50" width="22" height="12" rx="2" fill="#7a7a80" />
      <circle cx="31" cy="56" r="4" fill="#EE6A2C" opacity="0.85" />
    </svg>
  )
}

export function MotorBoard() {
  return (
    <svg viewBox="0 0 120 80" width="100%" height="100%">
      <rect width="120" height="80" fill="#26262a" />
      <rect x="18" y="16" width="84" height="48" rx="3" fill="#2f4a3a" />
      <rect x="28" y="24" width="18" height="14" fill="#1b1b1d" />
      <rect x="54" y="24" width="10" height="10" rx="5" fill="#9a8f70" />
      <rect x="70" y="24" width="22" height="8" fill="#55555b" />
      <path d="M30 50 h50 M30 56 h36" stroke="#6b8a76" strokeWidth="2" />
      <circle cx="84" cy="48" r="7" fill="#3a2a22" stroke="#D9534F" strokeWidth="2" />
    </svg>
  )
}

export function BatteryPhoto() {
  return (
    <svg viewBox="0 0 120 80" width="100%" height="100%">
      <rect width="120" height="80" fill="#e9e4dc" />
      <rect x="18" y="26" width="80" height="30" rx="8" fill="#3d3d43" stroke="#5a5a60" />
      <rect x="98" y="35" width="6" height="12" rx="2" fill="#5a5a60" />
      <rect x="26" y="33" width="18" height="16" rx="3" fill="#EE6A2C" opacity="0.8" />
      <path d="M58 36 l-6 8 h8 l-6 8" stroke="#ECECE8" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---------- Industry line art (light sections, ink colour) ---------- */
const lineProps = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

export function IndustryArt({ kind }: { kind: 'appliance' | 'electronics' | 'ebike' | 'fitness' | 'tools' }) {
  return (
    <svg viewBox="0 0 96 72" width="96" height="72" aria-hidden="true">
      {kind === 'appliance' && (
        <g {...lineProps}>
          <rect x="24" y="6" width="48" height="60" rx="4" />
          <line x1="24" y1="18" x2="72" y2="18" />
          <rect x="44" y="10" width="14" height="5" rx="1" fill="#0A0A0A" stroke="none" />
          <circle cx="48" cy="42" r="15" />
          <circle cx="48" cy="42" r="10" />
        </g>
      )}
      {kind === 'electronics' && (
        <g {...lineProps}>
          <rect x="12" y="8" width="72" height="44" rx="3" />
          <line x1="40" y1="64" x2="56" y2="64" />
          <line x1="48" y1="52" x2="48" y2="64" />
          <path d="M42 26 l4 6 h-5 l4 6" stroke="#0A0A0A" />
        </g>
      )}
      {kind === 'ebike' && (
        <g {...lineProps}>
          <circle cx="22" cy="50" r="14" />
          <circle cx="74" cy="50" r="14" />
          <path d="M22 50 L40 28 L62 28 L74 50 M40 28 L50 50 L62 28 M58 18 h10 M62 18 L62 28 M36 22 h10" />
          <rect x="44" y="30" width="14" height="8" rx="2" fill="#0A0A0A" stroke="none" />
        </g>
      )}
      {kind === 'fitness' && (
        <g {...lineProps}>
          <path d="M10 58 L78 48 L84 56 L16 66 Z" />
          <path d="M74 48 L78 14 M70 10 h18" />
          <circle cx="24" cy="58" r="3" fill="#0A0A0A" stroke="none" />
        </g>
      )}
      {kind === 'tools' && (
        <g {...lineProps}>
          <path d="M18 22 h46 a6 6 0 0 1 6 6 v4 a6 6 0 0 1 -6 6 h-46 z" />
          <path d="M70 26 h14 M70 34 h10" />
          <path d="M30 38 l-6 22 h18 l4 -22" />
          <rect x="22" y="56" width="22" height="10" rx="2" fill="#0A0A0A" stroke="none" />
        </g>
      )}
    </svg>
  )
}
