import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CITIES, JOB_CONTRACTS, JOB_DOMAINS, JOBS } from '../data'
import { Flag } from '../components/Brand'
import { Chips, normalize, SearchBar, Select } from '../components/Filters'
import { ArrowRight, Briefcase, Calendar, Clock } from '../components/Icons'
import PageHero from '../components/PageHero'

function JobCard({ job }) {
  // Pas encore de page de détail : on ouvre le formulaire de contact avec l'objet pré-rempli
  const apply = `/contact?sujet=${encodeURIComponent(`Candidature : ${job.title} (Réf. ${job.ref})`)}`
  return (
    <article className="job-card">
      <div className="job-card__main">
        <div className="job-card__top">
          <span className="job-card__domain">{job.domain}</span>
          <span className="job-card__ref">Réf. {job.ref}</span>
        </div>
        <h2 className="job-card__title">
          <Link to={apply}>{job.title}</Link>
        </h2>
        <p className="job-card__sector">Mission : {job.sector}</p>
        <ul className="job-card__meta">
          <li>
            <Flag code="tg" width={21} height={15} /> {job.location}
          </li>
          <li>
            <Briefcase size={16} /> {job.contract}
          </li>
          <li>
            <Clock size={16} /> {job.experience}
          </li>
        </ul>
      </div>

      <div className="job-card__side">
        {job.deadline && (
          <div className="job-card__deadline">
            <Calendar size={16} />
            <div>
              <span>Postuler avant le</span>
              <strong>{job.deadline}</strong>
            </div>
          </div>
        )}
        <Link to={apply} className="job-card__cta">
          Voir l'offre
          <span className="round-btn round-btn--lg">
            <ArrowRight size={15} />
          </span>
        </Link>
      </div>
    </article>
  )
}

export default function Jobs() {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('')
  const [contract, setContract] = useState('')
  const [domain, setDomain] = useState('')

  const results = useMemo(() => {
    const q = normalize(query.trim())
    return JOBS.filter(
      (j) =>
        (!country || j.city === country) &&
        (!contract || j.contract === contract) &&
        (!domain || j.domain === domain) &&
        (!q || normalize([j.title, j.sector, j.location, j.domain, j.ref].join(' ')).includes(q)),
    )
  }, [query, country, contract, domain])

  const n = results.length

  return (
    <>
      <PageHero image="/images/page-emplois.jpg" crumb="Recrutement" title="Rejoignez " highlight="nos équipes" />

      <section className="jobs">
        <div className="container">
          <div className="jobs-filters">
            <SearchBar placeholder="Poste, compétence, quartier..." onSearch={setQuery} />

            <Select
              label="Ville"
              value={country}
              onChange={setCountry}
              placeholder="Toutes les villes"
              width={196}
              options={CITIES.map((c) => ({ value: c.code, label: c.name }))}
            />
            <Select
              label="Contrat"
              value={contract}
              onChange={setContract}
              placeholder="Tous les contrats"
              width={244}
              options={JOB_CONTRACTS.map((c) => ({ value: c, label: c }))}
            />
          </div>

          <Chips items={JOB_DOMAINS} allLabel="Tous les domaines" value={domain} onChange={setDomain} />

          <p className="jobs-count">
            {n} offre{n > 1 ? 's' : ''} ouverte{n > 1 ? 's' : ''}
          </p>

          {n ? (
            <div className="jobs-list">
              {results.map((j) => (
                <JobCard key={j.ref} job={j} />
              ))}
            </div>
          ) : (
            <div className="jobs-empty">
              <strong>Aucune offre ne correspond à votre recherche.</strong>
              <span>Essayez d'élargir vos critères.</span>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
