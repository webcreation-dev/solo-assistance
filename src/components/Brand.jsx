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

/**
 * Logo officiel Solo Assistance (image fournie, couleurs d'origine conservées).
 * Sur fond foncé, il est posé sur un badge blanc pour rester intact et lisible.
 * variant: "light" (fond foncé → badge blanc), "color" (fond clair, sans badge), "gray" (bandeau partenaires)
 */
export function Logo({ variant = 'light', compact = false }) {
  return (
    <span className={`logo logo--${variant} ${compact ? 'logo--compact' : ''}`}>
      <img src="/images/logo-solo-assistance.png" alt="Solo Assistance" className="logo__img" width="413" height="89" />
    </span>
  )
}
