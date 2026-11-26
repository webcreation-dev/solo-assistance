import { AUDIENCES } from '../data'
import Contact from '../components/Contact'
import Formations from '../components/Formations'
import PageHero from '../components/PageHero'
import Packs from '../components/Packs'

const pad = (n) => String(n).padStart(2, '0')

export default function FormulesPage() {
  return (
    <>
      <PageHero image="/images/page-formules.jpg" crumb="Nos formules" title="Nos " highlight="formules" position="center 30%" />

      {/* Fonctionnement des abonnements (plan d'affaires : prépayé, réduction annuelle, forfaits modulables) */}
      <section className="who">
        <div className="container who__grid">
          <div className="who__media who__media--natural">
            <img src="/images/formules-chaque-besoin.jpg" alt="Bénéficiaire satisfait, pouce levé, dans son salon" />
          </div>
          <div className="who__text">
            <h2 className="title">
              Une formule pour <strong>chaque besoin</strong>
            </h2>
            <p>
              Nos trois formules s’emboîtent : chacune reprend la précédente et y ajoute des services. Vous choisissez
              le rythme des appels et des visites, et vous pouvez changer de formule à tout moment.
            </p>
            <p>
              L’abonnement se règle à l’avance, au mois ou au trimestre. Un paiement annuel donne droit à une
              réduction, et nos forfaits peuvent être adaptés aux revenus de chacun.
            </p>
            <p>
              Avec nos partenaires (ONG, institutions), certaines personnes peuvent bénéficier d’une prise en charge
              d’une partie de leur abonnement.
            </p>
          </div>
        </div>
      </section>

      <Packs />
      <Formations />

      <section className="panel panel--beige values" id="pour-qui">
        <div className="container">
          <h2 className="title">
            Pour <strong>qui</strong> ?
          </h2>
          <div className="values__grid">
            {AUDIENCES.map((a, i) => (
              <article key={a.title} className="value-card">
                <span className="value-card__num">{pad(i + 1)}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
