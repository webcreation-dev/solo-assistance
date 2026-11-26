import { useState } from 'react'
import { CITIES, CONTACT, mapsDirections, mapsEmbed } from '../data'
import { Flag } from '../components/Brand'
import { ArrowRight, Facebook, Instagram, Linkedin, Mail, Phone, PhoneFilled, Pin, Tiktok, Youtube } from '../components/Icons'
import PageHero from '../components/PageHero'

const SOCIALS = [
  { label: 'Facebook', Icon: Facebook },
  { label: 'Instagram', Icon: Instagram },
  { label: 'LinkedIn', Icon: Linkedin },
  { label: 'YouTube', Icon: Youtube },
  { label: 'TikTok', Icon: Tiktok },
]

const EMPTY = { name: '', email: '', phone: '', branch: '', subject: '', message: '', consent: false }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Indiquez votre nom et prénom.'
  if (!v.email.trim()) e.email = 'Indiquez votre adresse email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Cette adresse email ne semble pas valide.'
  if (!v.subject.trim()) e.subject = 'Indiquez le sujet de votre demande.'
  if (!v.message.trim()) e.message = 'Écrivez votre message.'
  if (!v.consent) e.consent = 'Votre accord est nécessaire pour traiter la demande.'
  return e
}

function Field({ label, required, error, children }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span className="field__label">
        {label} {required && <span className="req">*</span>}
      </span>
      {children}
      {error && <span className="field__error">{error}</span>}
    </label>
  )
}

function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    // Pas encore de serveur : on ouvre la messagerie de l'utilisateur avec le message pré-rempli.
    // À remplacer par un appel à l'API (fetch) quand le back-office sera prêt.
    const branch = CITIES.find((c) => c.code === values.branch)?.name ?? 'Non précisée'
    const body = [
      `Nom : ${values.name}`,
      `Email : ${values.email}`,
      `Téléphone : ${values.phone || '—'}`,
      `Ville : ${branch}`,
      '',
      values.message,
    ].join('\n')
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setValues(EMPTY)
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <h2 className="contact-form__title">Écrivez-nous</h2>
      <p className="contact-form__hint">
        Les champs marqués d'un astérisque <span className="req">*</span> sont obligatoires.
      </p>

      {sent && (
        <p className="contact-form__success" role="status">
          Merci ! Votre messagerie s'est ouverte avec votre message pré-rempli : il ne reste plus qu'à l'envoyer.
        </p>
      )}

      <div className="contact-form__grid">
        <Field label="Nom et prénom" required error={errors.name}>
          <input type="text" autoComplete="name" value={values.name} onChange={set('name')} />
        </Field>
        <Field label="Email" required error={errors.email}>
          <input type="email" autoComplete="email" value={values.email} onChange={set('email')} />
        </Field>
        <Field label="Téléphone">
          <input type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} />
        </Field>
        <Field label="Ville">
          <select value={values.branch} onChange={set('branch')} className={values.branch ? '' : 'is-placeholder'}>
            <option value="">Choisir une ville</option>
            {CITIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Sujet" required error={errors.subject}>
          <input type="text" value={values.subject} onChange={set('subject')} />
        </Field>
        <Field label="Message" required error={errors.message}>
          <textarea rows={6} value={values.message} onChange={set('message')} />
        </Field>
      </div>

      <label className={`consent ${errors.consent ? 'has-error' : ''}`}>
        <input type="checkbox" checked={values.consent} onChange={set('consent')} />
        <span>
          J'accepte que mes données soient utilisées pour traiter ma demande. Elles ne seront jamais cédées à des
          tiers. <span className="req">*</span>
        </span>
      </label>
      {errors.consent && <span className="field__error consent__error">{errors.consent}</span>}

      <button type="submit" className="btn btn--navy contact-form__submit">
        <span className="btn__label">Envoyer le message</span>
        <span className="btn__dot">
          <ArrowRight size={13} />
        </span>
      </button>
    </form>
  )
}

function Coordinates() {
  return (
    <aside className="coords">
      <h2 className="coords__title">Nos coordonnées</h2>
      <ul className="coords__list">
        <li>
          <span className="coords__icon">
            <Phone size={17} />
          </span>
          <div>
            <span className="coords__label">Téléphone</span>
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="coords__value">
              {CONTACT.phone}
            </a>
          </div>
        </li>
        <li>
          <span className="coords__icon">
            <Mail size={17} />
          </span>
          <div>
            <span className="coords__label">Email</span>
            <a href={`mailto:${CONTACT.email}`} className="coords__value">
              {CONTACT.email}
            </a>
          </div>
        </li>
        <li>
          <span className="coords__icon">
            <Pin size={17} />
          </span>
          <div>
            <span className="coords__label">Nos villes</span>
            <span className="coords__value coords__flags">
              {CITIES.map((c) => (
                <span key={c.code}>
                  <Flag code={c.flag} width={18} height={13} /> {c.name}
                </span>
              ))}
            </span>
          </div>
        </li>
      </ul>
      <span className="coords__label coords__follow">Suivez-nous</span>
      <div className="footer__socials">
        {SOCIALS.map(({ label, Icon }) => (
          <a key={label} href="#" aria-label={label}>
            <Icon size={14} />
          </a>
        ))}
      </div>
    </aside>
  )
}

function Branches() {
  const [active, setActive] = useState(CITIES[0].code)
  const current = CITIES.find((c) => c.code === active)

  return (
    <section className="panel panel--beige branches">
      <div className="container">
        <h2 className="title branches__title">
          Nos <strong>villes</strong>
        </h2>
        <div className="branches__grid">
          <div className="branches__list" role="tablist" aria-label="Nos villes">
            {CITIES.map((c) => (
              <button
                key={c.code}
                role="tab"
                aria-selected={c.code === active}
                className={`branch ${c.code === active ? 'is-active' : ''}`}
                onClick={() => setActive(c.code)}
              >
                <span className="branch__name">
                  <Flag code={c.flag} width={24} height={17} /> {c.name}
                </span>
                <span className="branch__line">
                  <Pin size={13} /> {c.city}
                </span>
                <span className="branch__line">
                  <PhoneFilled size={13} /> {c.phone}
                </span>
              </button>
            ))}
          </div>

          <div className="branches__map">
            <iframe
              key={current.code}
              title={`Carte — ${current.name}`}
              src={mapsEmbed(current.map)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={mapsDirections(current.map)} target="_blank" rel="noopener noreferrer" className="branches__route">
              <span className="branches__route-icon">
                <Pin size={14} />
              </span>
              Itinéraire
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function ContactPage() {
  return (
    <>
      <PageHero image="/images/page-contact.jpg" crumb="Être rappelé" title="Parlons de " highlight="vos besoins" />

      <section className="contact-page">
        <div className="container contact-page__grid">
          <ContactForm />
          <Coordinates />
        </div>
      </section>

      <Branches />
    </>
  )
}
