import { Link } from 'react-router-dom'
import { FORMATIONS } from '../data'
import { ArrowRight } from './Icons'

export function SectionHead({ title, strong, text, link, to = '#' }) {
  return (
    <div className="section-head">
      <div>
        <h2 className="title">
          {title} <strong>{strong}</strong>
        </h2>
        <p className="lead">{text}</p>
      </div>
      <Link to={to} className="link-arrow">
        {link} <ArrowRight size={13} />
      </Link>
    </div>
  )
}

export default function Formations() {
  return (
    <section className="formations" id="formations">
      <div className="container">
        <SectionHead
          title="Nos"
          strong="services à la carte"
          text="En complément de votre formule, des services ponctuels pour faciliter le quotidien et prendre soin de la santé et du moral."
          link="Voir toutes nos formules"
          to="/formules"
        />
        <div className="formations__grid">
          {FORMATIONS.map((f) => (
            <Link key={f.title} to="/contact" className="formation-card">
              <div className="formation-card__img">
                <img src={f.image} alt={f.title} loading="lazy" />
              </div>
              <div className="formation-card__body">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <div className="formation-card__foot">
                  <span>Demander ce service</span>
                  <span className="round-btn">
                    <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
