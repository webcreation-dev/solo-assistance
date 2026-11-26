import { useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BRAND, CITIES, FOOTER_COLUMNS, mapsDirections, SLOGAN } from '../data'
import BackToTop from './BackToTop'
import { Flag, Logo } from './Brand'
import { ArrowRight, ArrowUp, Facebook, Instagram, Linkedin, PhoneFilled, Pin, Tiktok, Youtube } from './Icons'

const SOCIALS = [
  { label: 'Facebook', Icon: Facebook },
  { label: 'Instagram', Icon: Instagram },
  { label: 'LinkedIn', Icon: Linkedin },
  { label: 'YouTube', Icon: Youtube },
  { label: 'TikTok', Icon: Tiktok },
]

export default function Footer() {
  const slotRef = useRef(null)
  return (
    <footer className="panel panel--navy footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>Assistance et accompagnement des personnes vivant seules au Togo. {SLOGAN}.</p>
            <div className="footer__socials">
              {SOCIALS.map(({ label, Icon }) => (
                <a key={label} href="#" aria-label={label}>
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="footer__col">
              <h4 className="eyebrow eyebrow--lime">{col.title}</h4>
              <ul>
                {col.links.map((l) =>
                  typeof l === 'string' ? (
                    <li key={l}>
                      <a href="#">{l}</a>
                    </li>
                  ) : (
                    <li key={l.label}>
                      {/* les ancres de l'accueil (/#…) ne sont jamais "actives" */}
                      {l.to.startsWith('/#') ? (
                        <Link to={l.to}>{l.label}</Link>
                      ) : (
                        <NavLink to={l.to} end>
                          {l.label}
                        </NavLink>
                      )}
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__filiales">
          <h4 className="eyebrow eyebrow--lime">Nos villes</h4>
          <div className="footer__filiales-grid">
            {CITIES.map((c) => (
              <div key={c.code} className="filiale">
                <div className="filiale__name">
                  <Flag code={c.flag} width={20} height={14} /> {c.name}
                </div>
                <div className="filiale__line">
                  <Pin size={11} /> {c.city}
                </div>
                <div className="filiale__line">
                  <PhoneFilled size={11} /> {c.phone}
                </div>
                <a href={mapsDirections(c.map)} target="_blank" rel="noopener noreferrer" className="filiale__route">
                  Itinéraire <ArrowRight size={11} />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 {BRAND}. Tous droits réservés.</span>
          <a href="#" className="footer__top-link" onClick={(e) => (e.preventDefault(), window.scrollTo({ top: 0, behavior: 'smooth' }))}>
            Haut de page
            <span ref={slotRef}>
              <ArrowUp size={13} />
            </span>
          </a>
          <BackToTop slotRef={slotRef} />
        </div>
      </div>
    </footer>
  )
}
