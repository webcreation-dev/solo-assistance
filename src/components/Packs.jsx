import { Link } from 'react-router-dom'
import { PACK_TERMS, PACKS } from '../data'
import Button from './Button'
import { ArrowRight, Check, Plus, Sparkle } from './Icons'

/* Jauge de niveau : 1, 2 ou 3 barres remplies */
function Level({ value }) {
  return (
    <span className="pack__level" aria-label={`Niveau ${value} sur 3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} className={n <= value ? 'is-on' : ''} />
      ))}
    </span>
  )
}

export default function Packs() {
  return (
    <section className="panel panel--beige packs" id="services">
      <div className="container">
        <div className="packs__head">
          <h2 className="title">
            Nos <strong>formules</strong>
          </h2>
          <p className="lead">
            Trois formules qui s’emboîtent : chacune reprend la précédente et va plus loin. Choisissez le niveau
            d’accompagnement qui vous ressemble.
          </p>
        </div>

        <div className="packs__grid">
          {PACKS.map((p, i) => (
            <article key={p.id} className={`pack pack--${p.id}`}>
              {p.badge && (
                <span className="pack__badge">
                  <Sparkle size={12} /> {p.badge}
                </span>
              )}

              <div className="pack__top">
                <span className="pack__kicker">Pack</span>
                <Level value={i + 1} />
              </div>
              <h3 className="pack__name">{p.name}</h3>
              <p className="pack__tagline">{p.tagline}</p>

              <ul className="pack__features">
                {p.includes && (
                  <li className="pack__includes">
                    <span className="pack__icon pack__icon--plus">
                      <Plus size={11} />
                    </span>
                    {p.includes}
                  </li>
                )}
                {p.features.map((f) => (
                  <li key={f}>
                    <span className="pack__icon">
                      <Check size={10} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              {p.summary && (
                <div className="pack__summary">
                  <span>Tout est inclus</span>
                  <p>{p.summary.join(' · ')}</p>
                </div>
              )}

              <Button tone={p.id === 'premium' ? 'lime' : p.id === 'confort' ? 'navy' : 'outline'} to="/contact" className="pack__cta">
                Choisir {p.name}
              </Button>
            </article>
          ))}
        </div>

        <div className="packs__terms">
          {PACK_TERMS.map((t) => (
            <span key={t}>
              <Check size={12} /> {t}
            </span>
          ))}
          <Link to="/contact" className="link-arrow">
            Parler à un conseiller <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
