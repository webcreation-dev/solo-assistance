import { BRAND, VALUES } from '../data'
import Contact from '../components/Contact'
import PageHero from '../components/PageHero'
import Partners from '../components/Partners'

const pad = (n) => String(n).padStart(2, '0')

export default function AboutPage() {
  return (
    <>
      <PageHero image="/images/page-lien.jpg" crumb="Qui sommes-nous" title="À propos de " highlight={BRAND} />

      <section className="who">
        <div className="container who__grid">
          <div className="who__media">
            <img src="/images/qui-sommes-nous.jpg" alt="Moment d’échange et de compagnie" />
          </div>
          <div className="who__text">
            <h2 className="title">
              Notre <strong>histoire</strong>
            </h2>
            <p>
              {BRAND} est une société d’assistance dédiée aux personnes qui vivent seules au Togo. Elle répond à
              leurs besoins de sécurité, de santé et de lien social, avec trois formules d’abonnement — Sérénité,
              Confort et Premium — et des services à la carte.
            </p>
            <p>
              Constituée en SARL selon l’Acte uniforme de l’OHADA, la société réunit une gérante, un responsable
              opérationnel, des assistants sociaux et un réseau de médecins et de cliniques partenaires, appuyés par
              une plateforme numérique.
            </p>
            <p>
              Lancée en phase pilote à Lomé en mars 2026, elle s’étendra ensuite à Aného et Kara, puis à l’ensemble
              du pays.
            </p>
          </div>
        </div>
      </section>

      <section className="panel panel--beige values">
        <div className="container">
          <h2 className="title">
            Ce qui nous <strong>guide</strong>
          </h2>
          <div className="values__grid">
            {VALUES.map((v, i) => (
              <article key={v.title} className="value-card">
                <span className="value-card__num">{pad(i + 1)}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Partners />
      <Contact />
    </>
  )
}
