import { CONTACT, CONTACT_STEPS } from '../data'
import Button from './Button'
import { PhoneFilled } from './Icons'

export default function Contact() {
  return (
    <section className="panel panel--lime contact" id="contact">
      <div className="container contact__grid">
        <div>
          <h2 className="contact__title">
            Parlons de
            <br />
            <strong>vos besoins</strong>
          </h2>
          <p className="contact__text">
            Échangez avec un conseiller pour choisir la formule adaptée, pour vous ou pour un proche.
          </p>
          <div className="contact__actions">
            <Button tone="navy" to="/contact">
              Nous écrire
            </Button>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="phone-pill">
              <span className="phone-pill__icon">
                <PhoneFilled size={13} />
              </span>
              {CONTACT.phone}
            </a>
          </div>
        </div>

        <ol className="steps">
          {CONTACT_STEPS.map((s, i) => (
            <li key={s.title} className={`step ${s.avatar ? 'step--active' : ''}`}>
              {s.avatar ? (
                <img className="step__avatar" src={s.avatar} alt="" />
              ) : (
                <span className="step__num">{i + 1}</span>
              )}
              <div>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
