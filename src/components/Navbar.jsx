import { Link, NavLink } from 'react-router-dom'
import { NAV_CTA, NAV_LINKS } from '../data'
import { Logo } from './Brand'
import Button from './Button'

/* Les ancres (/#services…) ne sont jamais "actives" : seules les vraies pages le sont. */
const isRoute = (to) => !to.includes('#')

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo" aria-label="Accueil">
        <Logo compact />
      </Link>
      <nav className="navbar__links">
        {NAV_LINKS.map((l) =>
          isRoute(l.to) ? (
            <NavLink key={l.label} to={l.to} end className={({ isActive }) => `navbar__link ${isActive ? 'is-active' : ''}`}>
              {l.label}
            </NavLink>
          ) : (
            <Link key={l.label} to={l.to} className="navbar__link">
              {l.label}
            </Link>
          ),
        )}
      </nav>
      <Button tone="lime" to={NAV_CTA.to} className="navbar__cta">
        {NAV_CTA.label}
      </Button>
    </header>
  )
}
