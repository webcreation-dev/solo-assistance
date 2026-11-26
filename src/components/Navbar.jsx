import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { CITIES, CONTACT, NAV_CTA, NAV_LINKS } from '../data'
import { Flag, Logo } from './Brand'
import Button from './Button'
import { ArrowRight, Close, Menu, Phone } from './Icons'

/* Les ancres (/#services…) ne sont jamais "actives" : seules les vraies pages le sont. */
const isRoute = (to) => !to.includes('#')

/* Menu plein écran pour mobile et tablette */
function MobileMenu({ open, onClose }) {
  // Échap pour fermer + page bloquée derrière le menu
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  return createPortal(
    <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open} id="menu-mobile">
      <div className="mobile-menu__head">
        <Link to="/" onClick={onClose} aria-label="Accueil" tabIndex={open ? 0 : -1}>
          <Logo compact />
        </Link>
        <button type="button" className="mobile-menu__close" onClick={onClose} aria-label="Fermer le menu" tabIndex={open ? 0 : -1}>
          <Close size={20} />
        </button>
      </div>

      <nav className="mobile-menu__links" aria-label="Menu principal">
        {NAV_LINKS.map((l, i) => (
          <NavLink
            key={l.label}
            to={l.to}
            end={l.to === '/'}
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
            className={({ isActive }) => `mobile-menu__link ${isActive && isRoute(l.to) ? 'is-active' : ''}`}
          >
            <span>{l.label}</span>
            <ArrowRight size={18} />
          </NavLink>
        ))}
      </nav>

      <div className="mobile-menu__foot">
        <Button tone="lime" to={NAV_CTA.to} onClick={onClose} tabIndex={open ? 0 : -1}>
          {NAV_CTA.label}
        </Button>
        <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="mobile-menu__phone" tabIndex={open ? 0 : -1}>
          <Phone size={15} /> Assistance 24h/24 : <strong>{CONTACT.phone}</strong>
        </a>
        <div className="mobile-menu__cities">
          {CITIES.map((c) => (
            <span key={c.code}>
              <Flag code={c.flag} width={16} height={11} /> {c.name}
            </span>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  // on referme le menu à chaque changement de page
  useEffect(() => setOpen(false), [pathname, hash])

  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo" aria-label="Accueil">
        <Logo compact />
      </Link>
      <nav className="navbar__links">
        {NAV_LINKS.map((l) =>
          isRoute(l.to) ? (
            <NavLink key={l.label} to={l.to} end={l.to === '/'} className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
              {l.label}
            </NavLink>
          ) : (
            <Link key={l.label} to={l.to} className="navbar__link">
              {l.label}
            </Link>
          ),
        )}
      </nav>
      <div className="navbar__actions">
        {/* flèche verte vers la page contact : toujours visible, même sur mobile */}
        <Button tone="lime" to={NAV_CTA.to} className="navbar__cta" aria-label={NAV_CTA.label}>
          {NAV_CTA.label}
        </Button>
        <button
          type="button"
          className="navbar__burger"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          <Menu size={20} />
        </button>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}
