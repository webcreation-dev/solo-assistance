import { useMemo, useState } from 'react'
import { CITIES, cityName, DOC_CATEGORIES, DOCUMENTS, USEFUL_LINKS } from '../data'
import { Flag } from '../components/Brand'
import Contact from '../components/Contact'
import { Chips, normalize, SearchBar, Select } from '../components/Filters'
import { ArrowUpRight, Download, Eye, Share } from '../components/Icons'
import PageHero from '../components/PageHero'


function PdfIcon() {
  return (
    <svg className="pdf-icon" width="36" height="46" viewBox="0 0 36 46" aria-hidden="true">
      <path d="M0 3a3 3 0 0 1 3-3h22l11 11v32a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3z" fill="#c8161d" />
      <path d="M25 0v8a3 3 0 0 0 3 3h8z" fill="#f2a5a8" />
      <rect x="3" y="15" width="30" height="28" rx="1.5" fill="#fff" />
      <text x="4" y="11" fill="#fff" fontFamily="Montserrat, sans-serif" fontSize="8.5" fontWeight="800">
        PDF
      </text>
      <path
        d="M11.5 37.5c3-5 6.5-11.5 6-15.5-.3-2.2-3-2-2.4.7.9 4 5.4 10.3 10.7 11.4 2.1.4 2.6-1.8.4-2.1-4.2-.6-10.6 2-14.2 5.4-1.4 1.4-.4 2.6.9 1.3"
        fill="none"
        stroke="#c8161d"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DocCard({ doc }) {
  const share = () => {
    const url = new URL(doc.file, window.location.origin).href
    if (navigator.share) navigator.share({ title: doc.title, url }).catch(() => {})
    else navigator.clipboard?.writeText(url)
  }
  return (
    <article className="doc-card">
      <div className="doc-card__top">
        <PdfIcon />
        <span className="doc-card__cat">{doc.category}</span>
      </div>
      <h2 className="doc-card__title">{doc.title}</h2>
      <p className="doc-card__text">{doc.text}</p>
      <div className="doc-card__meta">
        <span>
          {doc.city && <Flag code="tg" width={14} height={10} />}
          {doc.city ? cityName(doc.city) : 'Toutes villes'}
        </span>
        <span>{doc.size}</span>
        <span>
          {doc.downloads} téléchargement{doc.downloads === 1 ? '' : 's'}
        </span>
      </div>
      <div className="doc-card__actions">
        <a href={doc.file} target="_blank" rel="noopener noreferrer" className="doc-card__preview">
          <Eye size={15} /> Aperçu
        </a>
        <a href={doc.file} download className="doc-card__download">
          <span className="doc-card__download-dot">
            <Download size={14} />
          </span>
          Télécharger
        </a>
        <button className="share-btn doc-card__share" aria-label="Partager" onClick={share}>
          <Share size={12} />
        </button>
      </div>
    </article>
  )
}

export default function DocumentsPage() {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('')
  const [category, setCategory] = useState('')

  const results = useMemo(() => {
    const q = normalize(query.trim())
    return DOCUMENTS.filter(
      (d) =>
        // un document "Toutes villes" reste visible quelle que soit la ville choisie
        (!country || !d.city || d.city === country) &&
        (!category || d.category === category) &&
        (!q || normalize([d.title, d.category, d.text].join(' ')).includes(q)),
    )
  }, [query, country, category])

  return (
    <>
      <PageHero image="/images/page-documents.jpg" crumb="Ressources" title="Guides & " highlight="documents" />

      <section className="news-page">
        <div className="container">
          <div className="jobs-filters">
            <SearchBar placeholder="Rechercher un document..." onSearch={setQuery} className="news-page__search" />
            <Select
              label="Ville"
              value={country}
              onChange={setCountry}
              placeholder="Toutes les villes"
              width={196}
              className="news-page__country"
              options={CITIES.map((c) => ({ value: c.code, label: c.name }))}
            />
          </div>

          <Chips items={DOC_CATEGORIES} allLabel="Toutes les catégories" value={category} onChange={setCategory} />

          {results.length ? (
            <div className="articles-grid">
              {results.map((d) => (
                <DocCard key={d.title} doc={d} />
              ))}
            </div>
          ) : (
            <div className="jobs-empty">
              <strong>Aucun document ne correspond à votre recherche.</strong>
              <span>Essayez une autre catégorie ou une autre ville.</span>
            </div>
          )}
        </div>
      </section>

      <section className="panel panel--navy useful" id="liens-utiles">
        <div className="container">
          <h2 className="useful__title">
            Liens <strong>utiles</strong>
          </h2>
          <div className="useful__grid">
            {USEFUL_LINKS.map((group) => (
              <div key={group.title}>
                <h3 className="useful__country">
                  <Flag code="tg" width={21} height={15} /> {group.title}
                </h3>
                <ul className="useful__list">
                  {group.links.map((l) => (
                    <li key={l.url}>
                      <a href={`https://${l.url}`} target="_blank" rel="noopener noreferrer" className="useful-link">
                        <span>
                          <strong>{l.label}</strong>
                          <small>{l.url}</small>
                        </span>
                        <span className="useful-link__icon">
                          <ArrowUpRight size={13} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  )
}
