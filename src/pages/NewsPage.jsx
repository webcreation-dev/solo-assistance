import { useEffect, useMemo, useRef, useState } from 'react'
import { ARTICLE_THEMES, ARTICLES, CITIES } from '../data'
import Contact from '../components/Contact'
import { Chips, normalize, SearchBar, Select } from '../components/Filters'
import { ArrowRight, Share } from '../components/Icons'
import PageHero from '../components/PageHero'

const PER_PAGE = 9

function ArticleCard({ a }) {
  return (
    <article className="article-card">
      <a href="#" className="article-card__img">
        <img src={a.image} alt="" loading="lazy" />
      </a>
      <div className="article-card__body">
        <div className="news-meta">
          <span className="news-meta__cat">{a.category}</span>
          <span className="news-meta__date">{a.date}</span>
        </div>
        <h2>
          <a href="#">{a.title}</a>
        </h2>
        <p>{a.text}</p>
        <div className="news-actions">
          <a href="#" className="news-actions__read">
            Lire l'article
            <span className="round-btn">
              <ArrowRight size={13} />
            </span>
          </a>
          <button
            className="share-btn"
            aria-label="Partager"
            onClick={() => navigator.share?.({ title: a.title, url: window.location.href }).catch(() => {})}
          >
            <Share size={12} />
          </button>
        </div>
      </div>
    </article>
  )
}

export default function NewsPage() {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('')
  const [theme, setTheme] = useState('')
  const [page, setPage] = useState(1)
  const listRef = useRef(null)
  const firstRender = useRef(true)

  const results = useMemo(() => {
    const q = normalize(query.trim())
    return ARTICLES.filter(
      (a) =>
        (!country || a.city === country) &&
        (!theme || a.category === theme) &&
        (!q || normalize([a.title, a.text, a.category].join(' ')).includes(q)),
    )
  }, [query, country, theme])

  // Nouveau filtre → retour à la page 1
  useEffect(() => setPage(1), [query, country, theme])

  // Changement de page → on remonte en haut de la liste
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [page])

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const visible = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <>
      <PageHero image="/images/page-actualites.jpg" crumb="Conseils" title="Conseils & " highlight="actualités" />

      <section className="news-page">
        <div className="container">
          <div className="jobs-filters">
            <SearchBar placeholder="Rechercher une actualité..." onSearch={setQuery} className="news-page__search" />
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

          <Chips items={ARTICLE_THEMES} allLabel="Tous les thèmes" value={theme} onChange={setTheme} />

          <div ref={listRef} className="news-page__anchor" />
          {visible.length ? (
            <div className="articles-grid">
              {visible.map((a) => (
                <ArticleCard key={a.title} a={a} />
              ))}
            </div>
          ) : (
            <div className="jobs-empty">
              <strong>Aucune actualité ne correspond à votre recherche.</strong>
              <span>Essayez un autre thème ou une autre ville.</span>
            </div>
          )}

          {pages > 1 && (
            <nav className="pagination" aria-label="Pagination">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  className={`pagination__item ${n === page ? 'is-active' : ''}`}
                  aria-current={n === page ? 'page' : undefined}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              ))}
              {page < pages && (
                <button className="pagination__item" aria-label="Page suivante" onClick={() => setPage(page + 1)}>
                  <ArrowRight size={14} />
                </button>
              )}
            </nav>
          )}
        </div>
      </section>

      <Contact />
    </>
  )
}
