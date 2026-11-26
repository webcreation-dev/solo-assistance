import { useId } from 'react'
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

const NAVY = '#0a3a7d'
const GREEN = '#84bf21'

/* Symbole Solo Assistance : un cœur formé par une main (bleue) qui porte une personne (verte). */
export function LogoMark({ size = 40, tone = 'color' }) {
  const id = useId().replace(/:/g, '')
  const b = tone === 'light' ? '#ffffff' : tone === 'gray' ? '#9a9ea5' : NAVY
  const g = tone === 'gray' ? '#c3c6ca' : GREEN
  return (
    <svg width={size} height={size * 0.88} viewBox="40 40 680 600" aria-hidden="true" className="logo__mark">
      <defs>
        {/* fente entre le pouce et les doigts (vraie transparence, quel que soit le fond) */}
        <mask id={`${id}-hand`} maskUnits="userSpaceOnUse" x="0" y="0" width="760" height="680">
          <rect width="760" height="680" fill="#fff" />
          <path d="M392 524 C452 506 500 486 548 462" fill="none" stroke="#000" strokeWidth="11" strokeLinecap="round" />
        </mask>
      </defs>
      {/* tête bleue */}
      <circle cx="335" cy="118" r="64" fill={b} />
      {/* moitié gauche du cœur qui se prolonge en main ouverte */}
      <path
        fill={b}
        mask={`url(#${id}-hand)`}
        d="M388 288 C352 205 282 160 204 160 C118 160 58 222 60 298 C62 392 150 470 262 532 C338 574 420 596 500 568
           C578 540 640 482 704 412 C690 398 668 402 650 414 C604 444 556 470 498 488 C522 472 540 450 524 438
           C494 426 436 448 368 478 C334 492 300 502 268 506 C200 442 148 372 148 304 C148 250 194 218 256 222
           C320 226 362 254 388 288 Z"
      />
      {/* moitié droite du cœur (arc vert) */}
      <path
        fill={g}
        d="M420 232 C474 164 566 146 626 186 C688 228 694 334 606 442 L572 446 C626 362 644 276 604 228
           C564 186 486 192 420 232 Z"
      />
      {/* personne verte : tête + buste, dont le bas suit la courbe de la main */}
      <circle cx="516" cy="272" r="50" fill={g} />
      <path fill={g} d="M424 430 C426 372 468 336 518 336 C566 336 598 362 610 394 C560 404 500 416 424 430 Z" />
    </svg>
  )
}

/**
 * Logo horizontal : symbole | SOLO / ASSISTANCE
 * variant: "light" (sur fond bleu : bleu remplacé par du blanc), "color" (sur fond clair), "gray" (bandeau partenaires)
 */
export function Logo({ variant = 'light', compact = false }) {
  const text = variant === 'light' ? '#ffffff' : variant === 'gray' ? '#9a9ea5' : NAVY
  const green = variant === 'gray' ? '#c3c6ca' : GREEN
  return (
    <span
      className={`logo logo--${variant} ${compact ? 'logo--compact' : ''}`}
      style={{ '--logo-text': text, '--logo-green': green }}
      aria-label="Solo Assistance"
    >
      <LogoMark size={compact ? 50 : 80} tone={variant} />
      <span className="logo__sep" aria-hidden="true" />
      <span className="logo__words" aria-hidden="true">
        <span className="logo__name">SOLO</span>
        <span className="logo__sub">ASSISTANCE</span>
      </span>
    </span>
  )
}
