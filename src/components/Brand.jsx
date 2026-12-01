/* Drapeaux et logo Solo Assistance — dessinés en SVG pour rester nets à toute taille. */

export function Flag({ code, width = 20, height = 14 }) {
  const common = { width, height, viewBox: '0 0 30 20', className: 'flag', 'aria-hidden': true }
  if (code === 'bj')
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#e8112d" />
        <rect width="30" height="10" fill="#fcd116" />
        <rect width="12" height="20" fill="#008751" />
      </svg>
    )
  if (code === 'ci')
    return (
      <svg {...common}>
        <rect width="10" height="20" fill="#f77f00" />
        <rect x="10" width="10" height="20" fill="#ffffff" />
        <rect x="20" width="10" height="20" fill="#009e60" />
      </svg>
    )
  // Togo
  return (
    <svg {...common}>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} y={i * 4} width="30" height="4" fill={i % 2 ? '#ffce00' : '#006a4e'} />
      ))}
      <rect width="12" height="12" fill="#d21034" />
      <path
        fill="#fff"
        d="M6 2.4l.85 2.6h2.73l-2.2 1.6.84 2.6L6 7.6 3.78 9.2l.84-2.6-2.2-1.6h2.73z"
      />
    </svg>
  )
}

export const BLUE = '#114ea5'
export const GREEN = '#17bf6e'

/* Symbole Solo Assistance : casque d'écoute (vert) autour d'une bulle de discussion (bleue). Il remplace le « O » de SOLO. */
export function LogoMark({ size = 40, tone = 'color' }) {
  const g = tone === 'gray' ? '#c3c6ca' : GREEN
  const bubble = tone === 'light' ? '#ffffff' : tone === 'gray' ? '#9a9ea5' : BLUE
  const dots = tone === 'light' ? BLUE : '#ffffff'
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo__mark">
      {/* arceau */}
      <path d="M11 33 A21 21 0 0 1 53 33" fill="none" stroke={g} strokeWidth="5" strokeLinecap="round" />
      {/* écouteurs */}
      <rect x="5" y="28" width="10" height="17" rx="5" fill={g} />
      <rect x="49" y="28" width="10" height="17" rx="5" fill={g} />
      {/* micro */}
      <path d="M54 44 C54 53 47 57 38 57" fill="none" stroke={g} strokeWidth="3.5" strokeLinecap="round" />
      <rect x="31" y="54" width="9" height="6" rx="3" fill={g} />
      {/* bulle */}
      <path
        fill={bubble}
        d="M32 21 C41.5 21 47 27 47 34 C47 41 41.5 47 32 47 C29.6 47 27.4 46.6 25.4 45.9 L18.5 49 L20.6 42.6 C18.3 40.4 17 37.4 17 34 C17 27 22.5 21 32 21 Z"
      />
      <circle cx="25.5" cy="34" r="2.4" fill={dots} />
      <circle cx="32" cy="34" r="2.4" fill={dots} />
      <circle cx="38.5" cy="34" r="2.4" fill={dots} />
    </svg>
  )
}

/**
 * Logo : SOL[casque]ASSISTANCE + « A vos côtés, chez vous, chaque jour »
 * variant: "light" (sur fond bleu : SOL en blanc), "color" (sur fond clair), "gray" (bandeau partenaires)
 */
export function Logo({ variant = 'light', compact = false, tagline = true }) {
  const text = variant === 'light' ? '#ffffff' : variant === 'gray' ? '#9a9ea5' : BLUE
  const green = variant === 'gray' ? '#c3c6ca' : GREEN
  const tag = variant === 'light' ? 'rgba(255,255,255,0.85)' : variant === 'gray' ? '#a3a7ae' : '#3c5a8a'
  return (
    <span
      className={`logo logo--${variant} ${compact ? 'logo--compact' : ''}`}
      style={{ '--logo-text': text, '--logo-green': green, '--logo-tag': tag }}
      aria-label="Solo Assistance"
    >
      <span className="logo__line" aria-hidden="true">
        <span className="logo__name">SOL</span>
        <LogoMark size={compact ? 30 : 46} tone={variant} />
        <span className="logo__sub">ASSISTANCE</span>
      </span>
      {tagline && (
        <span className="logo__tag" aria-hidden="true">
          A vos côtés, chez vous, chaque jour
        </span>
      )}
    </span>
  )
}
