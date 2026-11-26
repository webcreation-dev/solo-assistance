import { Link } from 'react-router-dom'
import { ArrowRight, Share } from './Icons'
import { sharePage } from './share'

/* Carte d'article (page Conseils et "À lire aussi") */
export default function ArticleCard({ a }) {
  const to = `/actualites/${a.slug}`
  return (
    <article className="article-card">
      <Link to={to} className="article-card__img" tabIndex={-1} aria-hidden="true">
        <img src={a.image} alt="" loading="lazy" />
      </Link>
      <div className="article-card__body">
        <div className="news-meta">
          <span className="news-meta__cat">{a.category}</span>
          <span className="news-meta__date">{a.date}</span>
        </div>
        <h2>
          <Link to={to}>{a.title}</Link>
        </h2>
        <p>{a.text}</p>
        <div className="news-actions">
          <Link to={to} className="news-actions__read">
            Lire l'article
            <span className="round-btn">
              <ArrowRight size={13} />
            </span>
          </Link>
          <button className="share-btn" aria-label="Partager" onClick={() => sharePage(a.title, to)}>
            <Share size={12} />
          </button>
        </div>
      </div>
    </article>
  )
}
