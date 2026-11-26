import { ABOUT_POINTS, BRAND, CITIES } from '../data'
import { Flag } from './Brand'
import Button from './Button'
import { Check } from './Icons'

export default function About() {
  return (
    <section className="about" id="apropos">
      <div className="container about__grid">
        <div className="about__text">
          <h2 className="title">
            Briser la solitude, <strong>renforcer le lien</strong>
          </h2>
          <p className="lead">
            {BRAND} accompagne les personnes qui vivent seules au Togo : sécurité, suivi de santé et lien social, au
            travers de trois formules d'abonnement et de services à la carte.
          </p>
          <ul className="checklist">
            {ABOUT_POINTS.map((p) => (
              <li key={p}>
                <span className="checklist__icon">
                  <Check size={10} />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <Button tone="outline" to="/a-propos">
            Découvrir la société
          </Button>
        </div>

        <div className="about__media">
          <img src="/images/home-soignante.jpg" alt={`Aide-soignante ${BRAND} avec un bénéficiaire`} style={{ objectPosition: '45% center' }} />
          <div className="about__badge">
            <span className="eyebrow eyebrow--lime">Nos villes</span>
            <div className="about__flags">
              {CITIES.map((c) => (
                <span key={c.code}>
                  <Flag code={c.flag} width={17} height={12} /> {c.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
